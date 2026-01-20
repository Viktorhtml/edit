# Video Editing Service (static demo)

Open `edits.html` in your browser to view the demo site. It contains three packages and a Formspree-backed order form.

To run locally:

1. Open the file explorer and double-click `edits.html` or serve the folder with a static server (e.g. `npx http-server` or `python -m http.server`).

2. Click "Buy" on a package or fill the order form and submit to send an email via Formspree.

If you want a real payment integration, I can add Stripe/PayPal checkout next.

Email notifications (optional)

- This demo can send order notifications to your email using EmailJS (no server needed).
- Steps to enable:
  1. Sign up at https://www.emailjs.com/ and create an email service (e.g. Gmail via SMTP or other provider).
  2. Create a template and include template fields: `name`, `email`, `package`, `video`, `notes`, `order_id`, and `to_email` (optional).
  3. Copy your Service ID, Template ID and Public Key (User ID) from EmailJS.
  4. Open `edit.js` and replace the placeholders in the `EMAILJS_CONFIG` object with your values.
  5. Reload `edits.html`. When someone confirms an order, the site will call EmailJS to deliver the template to your configured email.

PayPal Buy button

- Clicking a package's "Buy" button now opens your PayPal.me link with the package price prefilled.
- To test: open `edits.html`, click a package's "Buy" button — a new tab should open to `https://paypal.me/2012q/<amount>`.

Change the PayPal link or amounts

- Edit `edit.js` and update the `PAYPAL_BASE` constant near the top. Example to change username:

  PAYPAL_BASE = 'https://paypal.me/yourUsername'

- The price used is taken from each package's `data-price` attribute in `edits.html`. To change a package price, edit the HTML in the appropriate `.package` element.

If you want the site to show the confirm modal before opening PayPal and then submit automatically, I can add that behavior.

If you want, I can configure a sample EmailJS template payload for you or add a server-side alternative (safer for secret keys).

# Video Editing Service (static demo)

Open `edits.html` in your browser to view the demo site. It contains three packages and a simulated checkout flow (no real payments).

To run locally:

1. Open the file explorer and double-click `edits.html` or serve the folder with a static server.

2. Click "Buy" on a package or fill the order form and confirm to simulate a purchase.

If you want a real payment integration, I can add Stripe/PayPal checkout next.

Email notifications (optional)

- This demo can send order notifications to your email using EmailJS (no server needed).
- Steps to enable:
  1. Sign up at https://www.emailjs.com/ and create an email service (e.g. Gmail via SMTP or other provider).
  2. Create a template and include template fields: `name`, `email`, `package`, `video`, `notes`, `order_id`, and `to_email` (optional).
  3. Copy your Service ID, Template ID and Public Key (User ID) from EmailJS.
  4. Open `edit.js` and replace the placeholders in the `EMAILJS_CONFIG` object with your values.
  5. Reload `edits.html`. When someone confirms an order, the site will call EmailJS to deliver the template to your configured email.

If you want, I can configure a sample EmailJS template payload for you or add a server-side alternative (safer for secret keys).
