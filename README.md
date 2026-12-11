# 🥤 Sipin  – Organic Drinks E-Commerce Website

## 1. About the Project

**Sipin ElitePass** is a modern and interactive organic drinks e-commerce web application developed to provide customers with a premium online shopping experience.

The application focuses on organic fruit-based beverages, featuring attractive product presentations, realistic 3D beverage can visuals, smooth animations, interactive shopping features and a responsive user interface.

Customers can explore different organic drink flavours, view product information, add products to their shopping cart, apply promotional coupons, manage their wishlist, place orders and track their purchases.

The application also provides separate **Customer and Admin Dashboards** to manage customer activities and store operations.

The Customer Dashboard allows users to manage their profiles, order history, saved addresses, reviews, notifications and reward points.

The Admin Dashboard provides management functionality for products, orders, customers, inventory, coupons, reviews and sales analytics.

The main objective of this project is to demonstrate how a modern e-commerce platform works by combining an interactive frontend, reusable components, state management, product management and customer-oriented shopping functionality.

---

## 2. Project Objectives

The major objectives of Sipin ElitePass are:

- To develop a modern organic drinks e-commerce website.
- To provide an attractive and user-friendly shopping experience.
- To display beverage products using realistic 3D visual elements.
- To implement product browsing and shopping cart functionality.
- To provide promotional offers and discount coupon functionality.
- To maintain customer order history and order tracking.
- To implement separate customer and admin dashboards.
- To provide product, order and customer management.
- To implement customer reviews and feedback management.
- To provide wallet rewards and loyalty points.
- To display sales analytics and order statistics.
- To develop a responsive application suitable for different screen sizes.

---

## 3. Main Features of the Application

### 3.1 Home Page

- Premium Sipin brand presentation.
- Attractive fruit-inspired design.
- Realistic beverage can visuals.
- Animated product presentations.
- Automatic flavour transitions.
- Add to Cart functionality.
- Promotional scrolling banners.
- Special offers and discount announcements.
- Responsive navigation.

### 3.2 Shop and Product Management

- Display available organic drink products.
- Product images and descriptions.
- Different beverage flavours.
- Product pricing.
- Product availability.
- Add to Cart functionality.
- Product quantity management.
- Product search and filtering.

### 3.3 Benefits and Ingredients

- Display organic beverage flavours.
- Product-wise ingredient information.
- Fruit and ingredient visuals.
- Descriptions of ingredients.
- Benefits information associated with each product.

### 3.4 Shopping Cart and Checkout

- Add products to the shopping cart.
- Increase and decrease product quantities.
- Remove products from the cart.
- Automatically calculate the subtotal.
- Apply promotional coupons.
- Calculate discounts.
- Display the final payable amount.
- Support eligible Smile Coin redemption.

### 3.5 Coupon and Promotional Offers

The application includes promotional offers such as:

- FIRST99 – ₹99 discount for eligible first-time customers.
- FLAT50 – 50% discount subject to coupon conditions.
- BUY6GET3 – Buy 6 and get 3 eligible cans free.

The coupon functionality includes:

- Coupon code validation.
- Minimum purchase requirements.
- Offer eligibility.
- Discount calculation.
- One coupon per checkout.
- Updated payable amount after applying the coupon.

### 3.6 Customer Dashboard

The customer dashboard provides:

- Customer profile management.
- My Orders.
- Previous Order History.
- Order Tracking.
- Wishlist.
- Shopping Cart.
- Smile Wallet.
- Reward Coins.
- Notifications.
- Saved Addresses.
- My Reviews.
- Account Settings.
- Help and Support.

### 3.7 Order Tracking

Customers can view their order progress through different stages:

1. Order Placed
2. Order Packed
3. Order Shipped
4. Out for Delivery
5. Delivered

The order history also supports:

- Delivered orders.
- Cancelled orders.
- Active orders.
- Order details.
- Order status information.

Customer order information is separated according to the logged-in customer in the frontend demonstration.

### 3.8 Sipin Smile Wallet

The application includes a customer reward system called **Sipin Smile Wallet**.

Features:

- Earn 10 Sipin Coins for eligible successful orders.
- View available reward coins.
- View reward transaction history.
- Redeem eligible coins during checkout.
- Apply eligible coupons and Smile Coins.
- Display wallet balance.

### 3.9 Customer Reviews and Feedback

Customers can:

- Submit product reviews.
- Give star ratings.
- Write comments.
- Add their location.
- Edit their submitted reviews.
- Delete their submitted reviews.
- View existing customer feedback.

The Contact section includes the customer review and feedback functionality.

### 3.10 Admin Dashboard

The Admin Dashboard provides management functionality for the complete store.

**Dashboard Overview**
- Total sales.
- Total orders.
- Total customers.
- Revenue information.
- Inventory alerts.
- Sales analytics.
- Order statistics.
- Recent orders.

**Product Management**
- Add products.
- View products.
- Edit products.
- Delete products.
- Update product information.
- Manage prices and availability.

**Order Management**
- View orders.
- Add orders.
- Edit orders.
- Delete orders.
- Update order status.
- View order details.
- Manage delivery information.

**Customer Management**
- View customers.
- Edit customer information.
- Delete customer records.
- View customer order information.

**Inventory Management**
- Manage product stock.
- View available inventory.
- Identify low-stock products.
- Update stock quantities.

**Coupon Management**
- Create promotional offers.
- Edit coupons.
- Delete coupons.
- Manage discount information.

**Review Management**
- View customer reviews.
- Edit reviews.
- Delete reviews.
- Moderate customer feedback.

**Reports and Analytics**
- Sales analytics.
- Order-status statistics.
- Pie charts.
- Bar graphs.
- CSV report downloads.
- PDF report downloads.

---

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building reusable user interface components |
| JavaScript | Application logic and interactive functionality |
| HTML5 | Structuring website content |
| CSS3 | Styling, layouts, responsiveness and visual effects |
| Three.js | Creating 3D visual elements |
| React Three Fiber | Integrating Three.js with React |
| Drei | Additional 3D scene utilities |
| GSAP | Animations and transitions |
| ScrollTrigger | Scroll-based animations |
| Lenis | Smooth scrolling |
| Zustand | Global state management |
| Bootstrap | Responsive layout utilities |
| Lucide React | Icons |
| Vite | Development server and build tool |

---

## 5. Application Architecture

The application is organized into reusable frontend components and functional modules.

### Customer Side

- Home Page
- Shop Page
- Benefits Page
- Contact Page
- Cart
- Checkout
- Customer Dashboard
- Order History
- Order Tracking
- Wishlist
- Smile Wallet
- Reviews and Feedback

### Admin Side

- Admin Dashboard
- Product Management
- Order Management
- Customer Management
- Inventory Management
- Coupon Management
- Review Management
- Reports and Analytics
- Settings

### Data Management

The current frontend demonstration uses browser-based storage and application state to manage demo information such as:

- Customer sessions.
- Products.
- Cart information.
- Orders.
- Reviews.
- Coupons.
- Reward coins.
- Notifications.

**Note:** The current version is a frontend demonstration. Production-grade multi-user synchronization, secure authentication, a centralized database and real payment processing require backend integration.

---

## 6. Project Installation and Execution

Follow the instructions below to run the project using Visual Studio Code.

### Prerequisites

Install the following software:

- Node.js (LTS version).
- npm (included with Node.js).
- Visual Studio Code.
- Git (for GitHub integration).

### Step 1: Download the Project

Download the Sipin ElitePass project ZIP and extract it to your computer.

### Step 2: Open the Project in VS Code

1. Open Visual Studio Code.
2. Select **File → Open Folder**.
3. Select the extracted `Sipin-ElitePass-GitHub` project folder.
4. Click Open.

### Step 3: Open the Terminal

Select:

**Terminal → New Terminal**

Make sure the terminal is opened inside the folder containing `package.json`.

### Step 4: Install Dependencies

Execute:

```bash
npm install
```

This command installs the required packages and dependencies defined in `package.json`.

### Step 5: Start the Development Server

Execute:

```bash
npm run dev
```

Vite starts the development server.

### Step 6: Open the Application

Open the local URL displayed in the terminal.

Usually:

```text
http://localhost:5173/
```

The Sipin ElitePass website will now run in your browser.

### Step 7: Create a Production Build

To generate an optimized production version, execute:

```bash
npm run build
```

The production files will be generated inside the `dist` directory.

### Step 8: Preview the Production Build

Execute:

```bash
npm run preview
```

This allows you to preview the generated production build locally.

---

## 7. Project Execution Commands – Quick Reference

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Generate production build
npm run build

# Preview production build
npm run preview
```

---

## 8. Future Enhancements

The following improvements can be considered for future development:

- Java Spring Boot backend integration.
- MySQL database integration.
- Spring Security authentication.
- Centralized customer and admin data management.
- Real payment gateway integration.
- Email and SMS notifications.
- Real-time delivery tracking.
- Cloud image storage.
- Production-grade deployment and monitoring.

---

## 9. Conclusion

Sipin ElitePass demonstrates the development of a modern organic drinks e-commerce application using React and modern frontend technologies.

The project combines interactive product presentations, shopping cart functionality, promotional offers, customer dashboards, order tracking, reward management and administrative operations.

It provides practical experience in component-based development, frontend state management, responsive design, animations and e-commerce application workflows.

The project can be further extended with a Java Spring Boot backend and MySQL database to support a complete production-ready multi-user e-commerce system.

---

**Project Name:** Sipin ElitePass – Organic Drinks E-Commerce Website

**Frontend:** React.js, JavaScript, HTML5 and CSS3

**Development Tool:** Visual Studio Code

**Build Tool:** Vite
