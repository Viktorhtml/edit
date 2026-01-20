(() => {
  /* EmailJS configuration - replace the placeholders with your EmailJS values.
     1) Create an account at https://www.emailjs.com/
     2) Add an email service and create a template that accepts the parameters below.
     3) Copy your Service ID, Template ID and Public Key (User ID) into the fields.
     Example template fields: name, email, package, video, notes, order_id, to_email
  */
  const EMAILJS_CONFIG = {
    serviceID: "YOUR_SERVICE_ID", // e.g. 'service_xxx'
    templateID: "YOUR_TEMPLATE_ID", // e.g. 'template_xxx'
    userID: "YOUR_PUBLIC_KEY", // e.g. 'user_xxx' (EmailJS public key)
    to_email: "your@email.com", // optional: recipient override
  };

  // Initialize EmailJS if configured (will be a no-op if placeholders remain)
  try {
    if (window.emailjs && EMAILJS_CONFIG.userID && !EMAILJS_CONFIG.userID.startsWith("YOUR_")) {
      window.emailjs.init(EMAILJS_CONFIG.userID);
    }
  } catch (e) {
    console.warn("EmailJS init error", e);
  }

  const buyButtons = document.querySelectorAll(".buy-btn");
  const PAYPAL_BASE = "https://paypal.me/2012q";
  const modal = document.getElementById("checkoutModal");
  const modalBody = document.getElementById("modalBody");
  const modalTitle = document.getElementById("modalTitle");
  const modalClose = document.getElementById("modalClose");
  const confirmBtn = document.getElementById("confirmBtn");
  const orderForm = document.getElementById("orderForm");
  const packageSelect = document.getElementById("packageSelect");
  const message = document.getElementById("message");

  function openModal(pkg, price) {
    modalTitle.textContent = `Checkout — ${pkg}`;
    modalBody.textContent = `You are about to purchase the ${pkg} package for $${price}. Click confirm to simulate checkout.`;
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  }

  buyButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const pkgEl = e.target.closest(".package");
      const pkg = pkgEl.getAttribute("data-package");
      const price = pkgEl.getAttribute("data-price");
      // pre-select package in form
      packageSelect.value = pkg;
      // Open PayPal.me link with the price in a new tab
      try {
        const url = `${PAYPAL_BASE}/${price}`;
        window.open(url, "_blank");
        message.textContent = `Opening PayPal to pay $${price} for the ${pkg} package...`;
      } catch (err) {
        console.error("Failed to open PayPal link", err);
        message.textContent = "Unable to open PayPal link — please copy this URL: " + PAYPAL_BASE;
      }
    });
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  confirmBtn.addEventListener("click", () => {
    // simulate checkout: create a fake order and show success
    const formData = new FormData(orderForm);
    const name = formData.get("name") || "Customer";
    const pkg = formData.get("package") || "Basic";
    const orderId = "ORD" + Date.now().toString(36).slice(-6).toUpperCase();
    closeModal();
    message.textContent = `Thank you, ${name}! Order ${orderId} received for ${pkg}. I'll contact you at ${formData.get("email")}.`;

    // Send notification email via EmailJS if configured
    try {
      if (window.emailjs && EMAILJS_CONFIG.serviceID && EMAILJS_CONFIG.templateID && !EMAILJS_CONFIG.serviceID.startsWith("YOUR_")) {
        const params = {
          to_email: EMAILJS_CONFIG.to_email,
          name: name,
          email: formData.get("email"),
          package: pkg,
          video: formData.get("video"),
          notes: formData.get("notes"),
          order_id: orderId,
        };
        emailjs.send(EMAILJS_CONFIG.serviceID, EMAILJS_CONFIG.templateID, params).then(
          () => {
            console.log("Notification email sent");
          },
          (err) => {
            console.error("EmailJS error", err);
            message.textContent += " (Email notification failed — check console and EmailJS config)";
          }
        );
      } else {
        // not configured — no-op
      }
    } catch (e) {
      console.error("Email send exception", e);
      message.textContent += " (Email notification error)";
    }

    orderForm.reset();
  });

  orderForm.addEventListener("submit", (ev) => {
    // If the form has an `action` attribute (e.g. Formspree), allow normal submission.
    // Only intercept when there is no action so the site can show the confirm modal.
    if (orderForm.getAttribute("action")) {
      // let the browser submit the form to the action URL (Formspree)
      return;
    }
    ev.preventDefault();
    // Show modal summary before confirming
    const fd = new FormData(orderForm);
    const pkg = fd.get("package");
    const email = fd.get("email");
    modalTitle.textContent = `Confirm Order — ${pkg}`;
    modalBody.textContent = `Package: ${pkg}\nContact: ${email}\nClick Confirm Purchase to finish (simulated).`;
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
  });

  // Side tutorial toggle: opens tutorial link in new tab
  const tutorialToggle = document.getElementById("tutorialToggle");
  const TUTORIAL_LINK = "https://youtu.be/ysz5S6PUM-U";
  if (tutorialToggle) {
    tutorialToggle.addEventListener("click", () => {
      try {
        window.open(TUTORIAL_LINK, "_blank");
      } catch (e) {
        console.error("Open tutorial failed", e);
      }
    });
  }
})();
