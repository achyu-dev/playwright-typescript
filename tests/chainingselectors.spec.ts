import {
  test,
  expect,
  Browser,
  Page,
  Locator,
  BrowserContext,
} from "@playwright/test";
import { webkit, chromium, firefox } from "@playwright/test";

test("Locators chaining test", async () => {
  const browser: Browser = await chromium.launch({
    headless: false,
  });

  const page = await browser.newPage();

  await page.goto("https://orangehrm.com/30-day-free-trial/");

  //   await page
  //     .locator("form#Form_getForm >> #Form_getForm_Name")
  //     .fill("John Doe");

  //   await page.locator("form#Form_getForm >> text=Get Your Free Trial").click();

  await page
    .locator("#Form_getForm")
    .locator("#Form_getForm_Name")
    .fill("John Doe");


  const form = await page.locator("form#Form_getForm");
  const button = page.getByRole("button", { name: "Get Your Free Trial" });

  await form.locator(button).click();

  await page.waitForTimeout(3000);
});
