const yearNode = document.querySelector("[data-year]");
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
let brandShimmerScheduled = false;

const enableBrandShimmer = () => {
  if (reducedMotionMq.matches) {
    return;
  }

  document.documentElement.classList.add("brand-shimmer-ready");
};

const scheduleBrandShimmer = () => {
  if (brandShimmerScheduled) {
    return;
  }

  brandShimmerScheduled = true;
  window.setTimeout(enableBrandShimmer, 300);
};

if (!reducedMotionMq.matches) {
  window.addEventListener("load", scheduleBrandShimmer, { once: true });

  if ("PerformanceObserver" in window) {
    try {
      const lcpObserver = new PerformanceObserver((entryList) => {
        if (entryList.getEntries().length > 0) {
          scheduleBrandShimmer();
          lcpObserver.disconnect();
        }
      });

      lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });
      window.addEventListener("pagehide", () => lcpObserver.disconnect(), { once: true });
    } catch {
      // Keep the load fallback when LCP observation isn't available.
    }
  }
}

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const desktopMq = window.matchMedia("(min-width: 1181px)");
const navDropdowns = Array.from(document.querySelectorAll(".nav-dropdown"));

const setDropdownState = (dropdown, open) => {
  const trigger = dropdown.querySelector("[data-nav-trigger]");
  dropdown.classList.toggle("is-open", open);
  trigger?.setAttribute("aria-expanded", open ? "true" : "false");
};

const closeDropdowns = (except) => {
  navDropdowns.forEach((dropdown) => {
    if (dropdown !== except) setDropdownState(dropdown, false);
  });
};

const setMenuState = (open) => {
  if (!menuToggle || !siteNav) {
    return;
  }

  menuToggle.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  menuToggle.setAttribute("aria-label", open ? "Close site menu" : "Open site menu");
  siteNav.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
};

const closeMenu = () => {
  setMenuState(false);
  closeDropdowns();
};

const openMenu = () => {
  setMenuState(true);
};

const toggleMenu = () => {
  if (!siteNav) {
    return;
  }
  setMenuState(!siteNav.classList.contains("is-open"));
};

document.addEventListener("click", (event) => {
  const dropdown = event.target.closest(".nav-dropdown");
  if (!dropdown) closeDropdowns();

  if (menuToggle && siteNav) {
    if (event.target === menuToggle || menuToggle.contains(event.target)) {
      return;
    }

    if (siteNav.classList.contains("is-open") && !siteNav.contains(event.target)) {
      closeMenu();
      return;
    }
  }
});

if (menuToggle) {
  menuToggle.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleMenu();
  });
}

if (siteNav) {
  siteNav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) {
      return;
    }

    if (!desktopMq.matches) {
      closeMenu();
    }
  });
}

navDropdowns.forEach((dropdown) => {
  const trigger = dropdown.querySelector("[data-nav-trigger]");
  const menu = dropdown.querySelector(".dropdown-menu");
  if (!(trigger instanceof HTMLButtonElement) || !menu) return;

  dropdown.addEventListener("pointerenter", (event) => {
    if (!desktopMq.matches || event.pointerType !== "mouse") return;
    closeDropdowns(dropdown);
    setDropdownState(dropdown, true);
  });

  dropdown.addEventListener("pointerleave", () => {
    if (desktopMq.matches && !dropdown.contains(document.activeElement)) setDropdownState(dropdown, false);
  });

  trigger.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = !dropdown.classList.contains("is-open");
    closeDropdowns(dropdown);
    setDropdownState(dropdown, open);
  });

  trigger.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    closeDropdowns(dropdown);
    setDropdownState(dropdown, true);
    const links = menu.querySelectorAll("a");
    links[event.key === "ArrowDown" ? 0 : links.length - 1]?.focus();
  });

  menu.addEventListener("keydown", (event) => {
    const links = Array.from(menu.querySelectorAll("a"));
    const currentIndex = links.indexOf(document.activeElement);
    let nextIndex;
    if (event.key === "ArrowDown") nextIndex = (currentIndex + 1) % links.length;
    if (event.key === "ArrowUp") nextIndex = (currentIndex - 1 + links.length) % links.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = links.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      links[nextIndex]?.focus();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      setDropdownState(dropdown, false);
      trigger.focus();
    }
  });
});

const resetMenuForDesktop = () => {
  if (desktopMq.matches) {
    closeMenu();
  }
};

if (desktopMq.addEventListener) {
  desktopMq.addEventListener("change", resetMenuForDesktop);
} else if (desktopMq.addListener) {
  desktopMq.addListener(resetMenuForDesktop);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const openDropdown = navDropdowns.find((dropdown) => dropdown.classList.contains("is-open"));
    if (openDropdown) {
      const trigger = openDropdown.querySelector("[data-nav-trigger]");
      setDropdownState(openDropdown, false);
      trigger?.focus();
      return;
    }
    closeMenu();
  }
});

const reviewForms = document.querySelectorAll("[data-review-form]");

reviewForms.forEach((reviewForm) => {
  const statusNode = reviewForm.querySelector("[data-review-status]");
  const submitButton = reviewForm.querySelector("[data-review-submit]");
  const errorNodes = new Map(
    Array.from(reviewForm.querySelectorAll("[data-error-for]"), (node) => [node.dataset.errorFor, node]),
  );

  const setStatus = (message, type = "") => {
    if (!statusNode) {
      return;
    }

    statusNode.textContent = message;
    statusNode.classList.remove("is-error", "is-success");

    if (type) {
      statusNode.classList.add(type === "error" ? "is-error" : "is-success");
    }
  };

  const clearErrors = () => {
    errorNodes.forEach((node) => {
      node.textContent = "";
      node.hidden = true;
    });
  };

  const showErrors = (errors = {}) => {
    Object.entries(errors).forEach(([key, message]) => {
      const node = errorNodes.get(key);
      if (!node || !message) {
        return;
      }

      node.textContent = message;
      node.hidden = false;
    });
  };

  reviewForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!(reviewForm instanceof HTMLFormElement) || !(submitButton instanceof HTMLButtonElement)) {
      return;
    }

    const reviewAppOrigin = (reviewForm.dataset.reviewAppOrigin || "").trim().replace(/\/+$/, "");
    clearErrors();
    setStatus("");

    if (!reviewAppOrigin) {
      setStatus("Review intake is not connected yet. Set REVIEW_APP_ORIGIN to wire this form to the review app.", "error");
      return;
    }

    const formData = new FormData(reviewForm);
    const payload = {
      websiteUrl: String(formData.get("websiteUrl") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      notes: String(formData.get("notes") || "").trim(),
    };

    if (!payload.websiteUrl || !payload.email) {
      showErrors({
        websiteUrl: payload.websiteUrl ? "" : "Enter a website URL.",
        email: payload.email ? "" : "Enter an email address.",
      });
      setStatus("Please correct the highlighted fields.", "error");
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";
    setStatus("Submitting your review request...");

    try {
      const endpoint = new URL("/api/review", reviewAppOrigin).toString();
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!data.ok) {
        showErrors(data.errors);
        setStatus(data.message || "Unable to submit your review request.", "error");
        return;
      }

      setStatus("Review request received. Redirecting...", "success");

      if (data.redirectTo) {
        window.location.href = new URL(data.redirectTo, reviewAppOrigin).toString();
        return;
      }

      reviewForm.reset();
    } catch {
      setStatus("Unable to reach the review service right now. Please try again shortly.", "error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = reviewForm.dataset.submitLabel || "Request Review";
    }
  });
});
