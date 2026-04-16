import 'dotenv/config';
import { test, expect } from '@playwright/test';
import { runSteps, configure } from "passmark";

configure({
  ai: {
    gateway: "openrouter"
  }
});

test.use({
  headless: !!process.env.CI,
});

const BASE_URL = "https://demo.vercel.store";

test("1. Shopping cart tests", async ({ page }) => {
  test.setTimeout(120_000); // increase timeout for AI execution
  await runSteps({
    page,
    userFlow: "Add product to cart",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click Acme Circles T-Shirt" },
      { description: "Select color", data: { value: "White" } },
      { description: "Select size", data: { value: "S" } },
      { description: "Add to cart", waitUntil: "My Cart is visible" },
    ],
    assertions: [{ assertion: "You can see My Cart with Acme Circles T-Shirt" }],
    test,
    expect
  });
});

test("2. Search and select product", async ({ page }) => {
  test.setTimeout(120_000); // increase timeout for AI execution
  await runSteps({
    page,
    userFlow: "Search and select product",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Enter 'Acme' in search input and click search button" },
      { description: "Click Acme Circles T-Shirt in search results" },
    ],
    assertions: [
      { assertion: "Home page is visible successfully" },
      { assertion: "Search results are displayed for 'Acme'" },
      { assertion: "Product detail page is displayed for Acme Circles T-Shirt" }
    ],
    test,
    expect
  });
});

test("3. Sort products low to high price", async ({ page }) => {
  test.setTimeout(120_000); // increase timeout for AI execution
  await runSteps({
    page,
    userFlow: "Sort products low to high price",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Select 'Price: Low to High' from sort dropdown" },
    ],
    assertions: [
      { assertion: "Products are sorted in ascending order of price" }
    ],
    test,
    expect
  });
});

test("4. Category navigation: All", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify All category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click All and verify the page navigates to /search" },
    ],
    assertions: [
      { assertion: "The URL ends with /search" }
    ],
    test,
    expect
  });
});

test("5. Category navigation: Bags", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Bags category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Bags and verify the page navigates to /search/bags" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/bags" }
    ],
    test,
    expect
  });
});

test("6. Category navigation: Drinkware", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Drinkware category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Drinkware and verify the page navigates to /search/drinkware" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/drinkware" }
    ],
    test,
    expect
  });
});

test("7. Category navigation: Electronics", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Electronics category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Electronics and verify the page navigates to /search/electronics" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/electronics" }
    ],
    test,
    expect
  });
});

test("8. Category navigation: Footware", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Footware category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Footware and verify the page navigates to /search/footware" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/footware" }
    ],
    test,
    expect
  });
});

test("9. Category navigation: Headwear", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Headwear category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Headwear and verify the page navigates to /search/headwear" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/headwear" }
    ],
    test,
    expect
  });
});

test("10. Category navigation: Hoodies", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Hoodies category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Hoodies and verify the page navigates to /search/hoodies" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/hoodies" }
    ],
    test,
    expect
  });
});

test("11. Category navigation: Jackets", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Jackets category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Jackets and verify the page navigates to /search/jackets" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/jackets" }
    ],
    test,
    expect
  });
});

test("12. Category navigation: Kids", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Kids category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Kids and verify the page navigates to /search/kids" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/kids" }
    ],
    test,
    expect
  });
});

test("13. Category navigation: Pets", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Pets category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Pets and verify the page navigates to /search/pets" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/pets" }
    ],
    test,
    expect
  });
});

test("14. Category navigation: Shirts", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Shirts category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Shirts and verify the page navigates to /search/shirts" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/shirts" }
    ],
    test,
    expect
  });
});

test("15. Category navigation: Stickers", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Stickers category link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click Stickers and verify the page navigates to /search/stickers" },
    ],
    assertions: [
      { assertion: "The URL ends with /search/stickers" }
    ],
    test,
    expect
  });
});

test("16. Footer navigation: Home", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Home footer link",
    steps: [
      { description: `Navigate to ${BASE_URL}/search` },
      { description: "Click the Home link in the footer" },
    ],
    assertions: [
      { assertion: "The URL path is the root '/' of demo.vercel.store" }
    ],
    test,
    expect
  });
});

test("17. Footer navigation: About", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify About footer link",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click the About link in the footer" },
    ],
    assertions: [
      { assertion: "The URL ends with /about" }
    ],
    test,
    expect
  });
});

test("18. Footer navigation: Terms & Conditions", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Terms & Conditions footer link",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click the Terms & Conditions link in the footer" },
    ],
    assertions: [
      { assertion: "The URL ends with /terms-conditions" }
    ],
    test,
    expect
  });
});

test("19. Footer navigation: Shipping & Return Policy", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Shipping & Return Policy footer link",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click the Shipping & Return Policy link in the footer" },
    ],
    assertions: [
      { assertion: "The URL ends with /shipping-return-policy" }
    ],
    test,
    expect
  });
});

test("20. Footer navigation: Privacy Policy", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify Privacy Policy footer link",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click the Privacy Policy link in the footer" },
    ],
    assertions: [
      { assertion: "The URL ends with /privacy-policy" }
    ],
    test,
    expect
  });
});

test("21. Footer navigation: FAQ", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Verify FAQ footer link",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click the FAQ link in the footer" },
    ],
    assertions: [
      { assertion: "The URL ends with /frequently-asked-questions" }
    ],
    test,
    expect
  });
});

test("22. Verify shopping cart can be emptied", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Add item to cart, then remove it and verify cart is empty",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click on Acme Mug product" },
      { description: "Click Add To Cart button and wait for the cart drawer to open showing My Cart" },
      { description: "Verify the item Acme Mug is visible in the cart" },
      { description: "Click the remove item button (X icon) next to Acme Mug to delete it from the cart" },
    ],
    assertions: [
      { assertion: "The cart shows the message 'Your cart is empty.'" }
    ],
    test,
    expect
  });
});

test("23. Proceed to checkout", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Add product to cart and proceed to checkout",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click on Acme Mug product" },
      { description: "Click Add To Cart button and wait for the cart drawer to open showing My Cart" },
      { description: "Click the Proceed to Checkout button in the cart drawer" },
    ],
    assertions: [
      { assertion: "The checkout or billing details page is displayed" }
    ],
    test,
    expect
  });
});

test("24. Enter billing details and continue to shipping", async ({ page }) => {
  test.setTimeout(180_000);
  await runSteps({
    page,
    userFlow: "Add product to cart, proceed to checkout, enter billing details, and continue to shipping",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click on Acme Mug product" },
      { description: "Click Add To Cart button and wait for the cart drawer to open showing My Cart" },
      { description: "Click the Proceed to Checkout button in the cart drawer" },
      { description: "Enter email address", data: { value: "testuser@example.com" } },
      { description: "Enter first name", data: { value: "John" } },
      { description: "Enter last name", data: { value: "Doe" } },
      { description: "Enter address", data: { value: "123 Test Street" } },
      { description: "Enter city", data: { value: "New York" } },
      { description: "Select country", data: { value: "United States" } },
      { description: "Select state or province", data: { value: "New York" } },
      { description: "Enter zip or postal code", data: { value: "10001" } },
      { description: "Click the Continue to Shipping button" },
    ],
    assertions: [
      { assertion: "The shipping page or shipping method section is displayed" }
    ],
    test,
    expect
  });
});

test("25. Select shipping method and continue to payment", async ({ page }) => {
  test.setTimeout(240_000);
  await runSteps({
    page,
    userFlow: "Add product to cart, enter billing details, select shipping method, and continue to payment",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click on Acme Mug product" },
      { description: "Click Add To Cart button and wait for the cart drawer to open showing My Cart" },
      { description: "Click the Proceed to Checkout button in the cart drawer" },
      { description: "Enter email address", data: { value: "testuser@example.com" } },
      { description: "Enter first name", data: { value: "John" } },
      { description: "Enter last name", data: { value: "Doe" } },
      { description: "Enter address", data: { value: "123 Test Street" } },
      { description: "Enter city", data: { value: "New York" } },
      { description: "Select country", data: { value: "United States" } },
      { description: "Select state or province", data: { value: "New York" } },
      { description: "Enter zip or postal code", data: { value: "10001" } },
      { description: "Click the Continue to Shipping button" },
      { description: "Select a shipping method from the available options" },
      { description: "Click the Continue to Payment button" },
    ],
    assertions: [
      { assertion: "The payment page or payment method section is displayed" }
    ],
    test,
    expect
  });
});

test("26. Return to shipping from payment section", async ({ page }) => {
  test.setTimeout(240_000);
  await runSteps({
    page,
    userFlow: "Navigate to payment section then return to shipping",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click on Acme Mug product" },
      { description: "Click Add To Cart button and wait for the cart drawer to open showing My Cart" },
      { description: "Click the Proceed to Checkout button in the cart drawer" },
      { description: "Enter email address", data: { value: "testuser@example.com" } },
      { description: "Enter first name", data: { value: "John" } },
      { description: "Enter last name", data: { value: "Doe" } },
      { description: "Enter address", data: { value: "123 Test Street" } },
      { description: "Enter city", data: { value: "New York" } },
      { description: "Select country", data: { value: "United States" } },
      { description: "Select state or province", data: { value: "New York" } },
      { description: "Enter zip or postal code", data: { value: "10001" } },
      { description: "Click the Continue to Shipping button" },
      { description: "Select a shipping method from the available options" },
      { description: "Click the Continue to Payment button" },
      { description: "Click the Return to Shipping link or button on the payment section" },
    ],
    assertions: [
      { assertion: "The shipping page or shipping method section is displayed" }
    ],
    test,
    expect
  });
});

test("27. Return to information from shipping section", async ({ page }) => {
  test.setTimeout(240_000);
  await runSteps({
    page,
    userFlow: "Navigate to shipping section then return to information",
    steps: [
      { description: `Navigate to ${BASE_URL}` },
      { description: "Click on Acme Mug product" },
      { description: "Click Add To Cart button and wait for the cart drawer to open showing My Cart" },
      { description: "Click the Proceed to Checkout button in the cart drawer" },
      { description: "Enter email address", data: { value: "testuser@example.com" } },
      { description: "Enter first name", data: { value: "John" } },
      { description: "Enter last name", data: { value: "Doe" } },
      { description: "Enter address", data: { value: "123 Test Street" } },
      { description: "Enter city", data: { value: "New York" } },
      { description: "Select country", data: { value: "United States" } },
      { description: "Select state or province", data: { value: "New York" } },
      { description: "Enter zip or postal code", data: { value: "10001" } },
      { description: "Click the Continue to Shipping button" },
      { description: "Click the Return to Information link or button on the shipping section" },
    ],
    assertions: [
      { assertion: "The information or billing details section is displayed" }
    ],
    test,
    expect
  });
});

test("28. Verify total cost is calculated correctly with multiple products", async ({ page }) => {
  test.setTimeout(300_000);
  await runSteps({
    page,
    userFlow: "Add multiple products to cart and verify total cost equals sum of product prices plus shipping",
    steps: [
      { description: `Navigate to ${BASE_URL}/product/acme-mug` },
      { description: "Click Add To Cart button and wait for the cart drawer to open showing My Cart" },
      { description: "Close the cart drawer" },
      { description: `Navigate to ${BASE_URL}/product/acme-cup` },
      { description: "Click Add To Cart button and wait for the cart drawer to open showing My Cart" },
      { description: "Close the cart drawer" },
      { description: `Navigate to ${BASE_URL}/product/acme-drawstring-bag` },
      { description: "Click Add To Cart button and wait for the cart drawer to open showing My Cart" },
      { description: "Click the Proceed to Checkout button in the cart drawer" },
      { description: "Enter email address", data: { value: "testuser@example.com" } },
      { description: "Enter first name", data: { value: "John" } },
      { description: "Enter last name", data: { value: "Doe" } },
      { description: "Enter address", data: { value: "123 Test Street" } },
      { description: "Enter city", data: { value: "New York" } },
      { description: "Select country", data: { value: "United States" } },
      { description: "Select state or province", data: { value: "New York" } },
      { description: "Enter zip or postal code", data: { value: "10001" } },
      { description: "Click the Continue to Shipping button" },
      { description: "Select a shipping method from the available options" },
      { description: "Click the Continue to Payment button" },
    ],
    assertions: [
      { assertion: "The total cost displayed equals the sum of all individual product prices plus the shipping cost" }
    ],
    test,
    expect
  });
});

test("29. Verify increasing product count updates cart total", async ({ page }) => {
  test.setTimeout(120_000);
  await runSteps({
    page,
    userFlow: "Add product to cart, increase quantity, and verify total updates correctly",
    steps: [
      { description: `Navigate to ${BASE_URL}/product/acme-mug` },
      { description: "Click Add To Cart button and wait for the cart drawer to open showing My Cart" },
      { description: "Note the price and quantity of Acme Mug in the cart. The quantity should be 1" },
      { description: "Click the plus (+) button next to Acme Mug to increase the quantity to 2" },
      { description: "Wait for the cart total to update" },
      { description: "Click the plus (+) button next to Acme Mug to increase the quantity to 3" },
      { description: "Wait for the cart total to update" },
    ],
    assertions: [
      { assertion: "The quantity of Acme Mug is 3 and the cart total equals the product price multiplied by 3" }
    ],
    test,
    expect
  });
});
