# Sipin ElitePass — Existing Project Feature Upgrade

This version is an additive upgrade to the uploaded SipZone/Sipin Vite + React project. The existing storefront, flavour artwork, product images, Three.js can scene, GSAP/ScrollTrigger motion, Lenis scrolling and visual theme are retained.

## Run on Windows (VS Code terminal)

```powershell
cd .\SipZone
npm install
npm run dev
```

For a production bundle:

```powershell
npm run build
```

## Demo accounts

- Customer: `customer` / `Customer@123`
- Admin: `admin` / `Admin@123`

These are frontend demonstration credentials only. Do not use them for a live store.

## Added in Sipin ElitePass — Deployment Edition

- Homepage reviews are removed from the homepage and shown only on the Contact page. Four clearly labelled sample reviews are seeded alongside customer-submitted reviews. Customers can edit/delete their own reviews using their signed-in account, or verify the review email in guest mode.
- Promotional strips now use stationary coloured backgrounds with moving text in opposite directions. The banners advertise FIRST99 (₹99 off first order), FLAT50 (50% off with ₹299 minimum), and BUY6GET3 (buy 6 and add 3 free; 9 cans total, the 3 lowest-priced cans are discounted).
- Checkout displays available offers and allows only one coupon at a time. Coupon checks include active status, first-order eligibility, minimum order value, expiry and usage limit when those fields are configured. Admin-created active coupons are also listed.
- Admin analytics uses order status counts for its bar and doughnut charts; the doughnut has an empty state when there are no orders. The chart recalculates when the admin updates order status.
- Existing customer-specific order history, admin-wide order access, wallet demo coins, product and order management, CSV/PDF report export, and original storefront assets remain included.
- Contact: `rushitungana7@gmail.com` and `support@sipin.in`.

## Important prototype limitations

This is still a frontend-only demo. Orders, customers, coupons, reviews, rewards and notifications are stored in the current browser's `localStorage`; they are not synchronized across browsers, devices or different users. The demo login is not secure production authentication. Demo payments are not real payment processing. Reward coins are demo credits and not real cash. Email links open the visitor's email application; no email service is connected. No shipping carrier, refund gateway, backend database or server-enforced authorization is connected.

For production, connect this frontend to a Java Spring Boot + Spring Security + MySQL backend, enforce role permissions server-side, hash passwords, and integrate a real payment provider and delivery service. Never expose production secrets in frontend code.

## Preservation note

The changes in this upgrade were made to add the requested functionality while retaining the existing website theme, product assets, images and animation components. Review the project locally before publishing.

## GitHub and deployment (Vercel)

1. Extract the ZIP. Open the `SipZone` folder in VS Code (the folder containing `package.json`).
2. In the terminal run `npm install`, then `npm run build`. The production files are generated in `dist/`.
3. Create a new empty GitHub repository. In the project folder run:

```bash
git init
git add .
git commit -m "Prepare Sipin ElitePass for deployment"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

4. Sign in to Vercel, choose **Add New → Project**, import the GitHub repository, and use these settings:
   - Framework preset: Vite
   - Root directory: `SipZone` if you uploaded the parent folder; otherwise `./`
   - Build command: `npm run build`
   - Output directory: `dist`
5. Deploy. Vercel will provide a public URL. Future pushes to `main` trigger redeployment.

A `vercel.json` rewrite is included so direct navigation to app routes returns the Vite application. Do not commit `.env` files, API keys or real passwords.

## Before calling it production-ready

This ZIP is a deployable frontend demonstration, not a production commerce backend. Browser `localStorage` data is private to that browser and is not shared between customers, devices or the admin's browser. Demo login is not secure authentication; demo checkout does not collect real payments; wallet coins are demo credits; and emails are opened via a mail link rather than sent by a server. For a real multi-user store, connect Spring Boot + Spring Security + MySQL, server-side role checks, hashed passwords, a payment gateway and a shipping provider.
