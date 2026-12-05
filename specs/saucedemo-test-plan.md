# SauceDemo Core E-commerce User Operations Test Plan

## Application Overview

Five independent end-to-end scenarios for the SauceDemo storefront at https://www.saucedemo.com. Exploration verified a Swag Labs login form, six inventory products with alphabetical and price sort options, product detail pages, cart item controls, checkout information validation, order overview totals, and order-completion confirmation. Use the published standard_user / secret_sauce demo credentials and a fresh browser context for each scenario. The UI displays accessible names including Login, Sort products, Add to cart, Cart, Continue, Finish, and Back Home.

## Test Scenarios

### 1. Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. Standard user can sign in to the storefront

**File:** `tests/saucedemo/authentication.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com/ in a fresh browser context.
    - expect: The Swag Labs login form is displayed with Username, Password, and Login controls.
  2. Enter standard_user in Username and secret_sauce in Password, then click Login.
    - expect: The browser navigates to /inventory.html.
    - expect: The Products heading and product sort control are visible.
    - expect: The inventory list is displayed.
  3. As a negative check, use a fresh context and enter locked_out_user with secret_sauce, then click Login.
    - expect: Login is rejected and the alert reads "Epic sadface: Sorry, this user has been locked out."; the inventory page is not opened.

### 2. Product discovery

**Seed:** `tests/seed.spec.ts`

#### 2.1. Sort inventory and inspect a product detail

**File:** `tests/saucedemo/product-discovery.spec.ts`

**Steps:**
  1. Sign in with standard_user / secret_sauce.
    - expect: The inventory page displays product cards and a Sort products dropdown.
  2. Select Price (low to high) from Sort products.
    - expect: The selected sort option is Price (low to high).
    - expect: Sauce Labs Onesie, priced $7.99, appears before the higher-priced items.
  3. Open the Sauce Labs Onesie product using its product name or View details control.
    - expect: The product detail page is shown at an inventory-item.html URL.
    - expect: Sauce Labs Onesie, its description, $7.99 price, Add to cart, and Back to products are visible.
  4. Click Back to products.
    - expect: The inventory page is displayed again.

### 3. Cart management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add products to the cart and remove an item

**File:** `tests/saucedemo/cart-management.spec.ts`

**Steps:**
  1. Sign in with standard_user / secret_sauce and open the inventory page.
    - expect: The Products inventory is visible.
  2. Click Add to cart for Sauce Labs Onesie and Sauce Labs Bike Light.
    - expect: The cart indicator shows two items.
  3. Open the Cart.
    - expect: The Your Cart page lists Sauce Labs Onesie and Sauce Labs Bike Light, each with quantity 1, price, and a Remove control.
    - expect: Continue Shopping and Checkout controls are visible.
  4. Remove Sauce Labs Onesie.
    - expect: The onesie is removed from the cart, the bike light remains, and the cart indicator reflects one item.
  5. Click Continue Shopping.
    - expect: The inventory page is displayed.

### 4. Checkout validation and review

**Seed:** `tests/seed.spec.ts`

#### 4.1. Validate checkout information and review the order

**File:** `tests/saucedemo/checkout-review.spec.ts`

**Steps:**
  1. Sign in, add Sauce Labs Onesie to the cart, open the cart, and click Checkout.
    - expect: The Checkout: Your Information form is displayed with First Name, Last Name, Zip/Postal Code, Cancel, and Continue controls.
  2. Click Continue while leaving all customer information blank.
    - expect: An alert displays the validation message Error: First Name is required.
    - expect: The user remains on checkout-step-one.html.
  3. Enter Test, Customer, and 12345 in First Name, Last Name, and Zip/Postal Code, then click Continue.
    - expect: The Checkout: Overview page is displayed.
    - expect: The selected item and quantity are listed.
    - expect: Payment information and shipping information are shown, along with item total, tax, and total.
    - expect: Finish and Cancel controls are visible.

### 5. Order placement

**Seed:** `tests/seed.spec.ts`

#### 5.1. Complete a purchase and verify confirmation

**File:** `tests/saucedemo/order-placement.spec.ts`

**Steps:**
  1. In a fresh context, sign in with standard_user / secret_sauce, add Sauce Labs Onesie to the cart, and proceed through Checkout with Test, Customer, and 12345 as customer information.
    - expect: The Checkout: Overview page contains the selected item and order totals.
  2. Click Finish.
    - expect: The browser navigates to /checkout-complete.html.
    - expect: The Checkout: Complete! state is displayed with Thank you for your order! and the dispatch confirmation message.
    - expect: The cart indicator is empty and Back Home is visible.
  3. Click Back Home.
    - expect: The inventory page is displayed.
