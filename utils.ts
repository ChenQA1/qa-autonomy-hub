export const cleanJson = (text: string): string => {
  // Remove markdown code blocks if present
  let clean = text.replace(/```json/g, '').replace(/```/g, '');
  return clean.trim();
};

export const generateId = () => Math.random().toString(36).substr(2, 9);

export const exampleSpecLogin = `
# Project: SecureBank Mobile Login

## Feature: User Authentication
Users should be able to log in to the mobile banking app using their username and password.

### Happy Path
1. User opens app.
2. User enters valid username "testuser".
3. User enters valid password "Pass123!".
4. User taps "Login".
5. App redirects to Dashboard.

### Negative Paths
- If password is empty, show "Password required".
- If username is empty, show "Username required".
- If credentials invalid, show "Invalid login details".

### Requirements
- Passwords must be masked.
- Login button disabled until fields are filled.
`;

export const exampleSpecEcommerce = `
# Project: ShopFast Checkout

## Feature: Guest Checkout
Allow users to buy items without creating an account.

### Flow
1. User adds "Red T-Shirt" to cart.
2. User clicks "Checkout".
3. User selects "Guest Checkout".
4. User enters shipping address.
5. User enters credit card (simulated).
6. User clicks "Place Order".
7. System shows "Order Confirmed" page with Order ID.

### Constraints
- Shipping address must validate ZIP code.
- Credit card must be 16 digits.
`;
