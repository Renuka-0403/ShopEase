# E-Commerce Website – Development Plan

## 1. Project Overview

The E-Commerce Website is a frontend web application developed using React.js. It allows users to browse products, view product details, add products to a shopping cart, manage selected items and proceed to checkout.

The application will have a simple, user-friendly interface with easy navigation between different pages.

## 2. Pages and Main Features

### 1. Home Page
- Display the main navigation bar.
- Provide a homepage banner section.
- Display product categories.
- Show featured products.
- Provide options to explore and view products.
- Include a footer with basic website links.

### 2. Product List Page
- Display all available products.
- Provide a search bar to find products.
- Include category filters.
- Provide sorting options.
- Display products in a grid layout.
- Allow users to view individual product details.

### 3. Product Detail Page
- Display the selected product image.
- Show product name and price.
- Display product information and specifications.
- Provide available product options.
- Include a quantity selector.
- Provide an Add to Cart button.
- Display related products.

### 4. Shopping Cart Page
- Display products added to the cart.
- Show product images, names and prices.
- Allow users to increase or decrease product quantities.
- Allow users to remove products.
- Calculate subtotal and total amount.
- Provide a Proceed to Checkout option.

### 5. Checkout Page
- Collect customer information.
- Provide delivery address fields.
- Include payment method options.
- Display the order summary.
- Calculate the final order amount.
- Provide a Place Order button.
- Validate the required form fields.

### 6. Login Page
- Provide email and password input fields.
- Include a Remember Me option.
- Provide a Forgot Password link.
- Include a Login button.
- Provide an option to create a new account.
- Validate login form inputs.

## 3. Reusable UI Components

The following reusable components will be developed to maintain consistency across the application:

1. Navbar – Navigation between website pages.
2. Footer – Displays website information and links.
3. ProductCard – Displays product image, name and price.
4. Button – Reusable buttons for different actions.
5. SearchBar – Allows users to search for products.
6. QuantitySelector – Allows users to update product quantities.
7. InputField – Reusable form input fields.
8. CartItem – Displays individual products in the shopping cart.

## 4. Navigation and User Flow

The application will follow this navigation flow:

1. Users enter the Home Page.
2. Users navigate to the Product List Page.
3. Users select a product to view its details.
4. Users add the selected product to the Shopping Cart.
5. Users review and update their cart.
6. Users proceed to the Checkout Page.
7. Users provide their details and select a payment method.
8. Users place their order.

The Login Page will allow users to access their accounts.

Navigation links will be provided through the common navigation bar.

## 5. Functional Requirements and Form Validations

### Functional Requirements
- Display products in an organised layout.
- Navigate between all six pages.
- Search and filter products.
- View individual product information.
- Add products to the shopping cart.
- Update product quantities.
- Remove products from the cart.
- Calculate the total price automatically.
- Collect customer details during checkout.

### Form Validations
- Email address must follow a valid email format.
- Password field must not be empty.
- Required customer information must be provided.
- Phone number must contain valid digits.
- Postal code must follow the appropriate format.
- Payment method must be selected before placing an order.

## 6. Suggested Project Folder Structure

ecommerce-website/

- public/
- src/
  - components/
    - Navbar.jsx
    - Footer.jsx
    - ProductCard.jsx
    - Button.jsx
    - SearchBar.jsx
    - QuantitySelector.jsx
    - InputField.jsx
    - CartItem.jsx
  - pages/
    - Home.jsx
    - ProductList.jsx
    - ProductDetail.jsx
    - Cart.jsx
    - Checkout.jsx
    - Login.jsx
  - assets/
  - App.jsx
  - App.css
  - main.jsx
- package.json
- README.md

## 7. Technologies Required

- HTML5 – Basic web page structure.
- CSS3 – Styling and responsive layouts.
- JavaScript – Application functionality.
- React.js – Building reusable UI components.
- Vite – Development server and project setup.
- React Router DOM – Navigation between pages.
- VS Code – Code editor.
- Git and GitHub – Version control and project management.

## 8. Development and Testing Order

### Development Order

1. Set up the React project using Vite.
2. Create the project folder structure.
3. Develop the common Navbar and Footer components.
4. Develop the Home Page.
5. Develop the Product List Page.
6. Develop the Product Detail Page.
7. Develop the Shopping Cart Page.
8. Develop the Checkout Page.
9. Develop the Login Page.
10. Connect all pages using React Router DOM.
11. Implement the required functionality.
12. Apply CSS styling to all pages.

### Testing Order

1. Check whether all six pages load correctly.
2. Test navigation between pages.
3. Check product search and filtering.
4. Test product details and cart functionality.
5. Check quantity updates and product removal.
6. Verify subtotal and total calculations.
7. Test checkout form validations.
8. Test login form validations.
9. Check the website layout and responsiveness.

## 9. Expected Outcome

The expected outcome is a simple, functional and user-friendly E-Commerce Website with six connected pages. Users should be able to browse products, view product information, manage their shopping cart and complete the checkout process through an organised interface.

The project will be developed step by step using React.js and related frontend technologies.
