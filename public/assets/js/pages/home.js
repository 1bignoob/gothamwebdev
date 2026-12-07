const reviewForm = document.querySelector("[data-review-form]");

if (reviewForm) {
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
      submitButton.textContent = "Request Review";
    }
  });
}