from playwright.sync_api import sync_playwright, Page, expect
import time

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    try:
        context = browser.new_context()
        page = context.new_page()

        email = f"testuser_{int(time.time())}@example.com"

        # --- Registration ---
        page.goto("http://localhost:3000/register")
        page.get_by_label("Name").fill("Test User")
        page.get_by_label("Email").fill(email)
        page.get_by_label("Password").fill("password123")
        page.get_by_role("button", name="Register").click()
        page.wait_for_url("http://localhost:3000/login")

        # --- Login ---
        page.get_by_label("Email").fill(email)
        page.get_by_label("Password").fill("password123")
        page.get_by_role("button", name="Login").click()
        page.wait_for_url("http://localhost:3000/dashboard")

        # --- Add to Cart ---
        page.goto("http://localhost:3000/artworks")
        first_artwork_card = page.locator('.grid > div').first
        add_to_cart_button = first_artwork_card.get_by_role("button", name="Add to Cart")
        add_to_cart_button.click()
        cart_count = page.locator('nav').get_by_role("link", name="Shopping Cart").locator('span')
        expect(cart_count).to_have_text("1")
        page.locator('nav').get_by_role("link", name="Shopping Cart").click()
        page.wait_for_url("http://localhost:3000/cart")

        # --- Checkout ---
        page.get_by_role("link", name="Proceed to Checkout").click()
        page.wait_for_url("http://localhost:3000/checkout")
        expect(page.locator('h1:has-text("Checkout")')).to_be_visible()
        page.screenshot(path="jules-scratch/verification/verification.png")

    finally:
        browser.close()

with sync_playwright() as playwright:
    run(playwright)
