import {expect, type Locator, test} from "@playwright/test";

test.describe("Shop tests", () => {
    test.beforeEach(async ({page}) => {
        await page.goto("https://shop.tl-academy.ee/checkout");

    });

    test('TL-16-4 place order button test with delivery check + validation', async ({ page }) => {
        const emailInput = page.getByPlaceholder("Email address");
        const fullNameInput = page.getByTestId("name-input");
        const nameError = page.getByTestId("name-error");
        const deliveryMethodParcelCheckbox = page.getByTestId("delivery-parcel-locker-option");
        const deliveryMethodHomeCheckbox = page.getByTestId("delivery-home-option");
        const deliveryCost = page.getByTestId("summary-delivery");
        const totalSum = page.locator("#total");
        const placeOrderBtn = page.locator("button.place");
        const orderMessage = page.getByTestId("order-message");

        // delivery check: parcel locker is selected by default
        await expect(deliveryCost).toHaveText("€3.99");
        await expect(totalSum).toHaveText("€82.99");

        await deliveryMethodHomeCheckbox.check();
        await expect(deliveryMethodHomeCheckbox).toBeAttached();
        await expect(deliveryMethodHomeCheckbox).toBeVisible();
        await expect(deliveryCost).toHaveText("€5.99");
        await expect(totalSum).toHaveText("€84.99");

        await deliveryMethodParcelCheckbox.check();
        await expect(deliveryCost).toHaveText("€3.99");
        await expect(totalSum).toHaveText("€82.99");

        // validation: full name must contain first and last name
        await expect(placeOrderBtn).toBeDisabled();
        await emailInput.fill("test@test.test");
        await fullNameInput.fill("Test");
        await fullNameInput.blur();
        await expect(nameError).toBeVisible();
        await expect(placeOrderBtn).toBeDisabled();

        // place order
        await fullNameInput.fill("Test User");
        await expect(nameError).not.toBeVisible();
        await expect(placeOrderBtn).toBeEnabled();
        await placeOrderBtn.click();
        await expect(orderMessage).toHaveText("Order placed. Thank you!");
    });
});
