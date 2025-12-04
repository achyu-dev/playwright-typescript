// https://naveenautomationlabs.com/opencart/index.php?route=account/login

/*
pwtest@opencart.com
playwright123
*/

import { test, expect, Browser, Page, Locator } from "@playwright/test";
import { webkit, chromium, firefox } from "@playwright/test";

test("Logon test", async () => {
  const browser: Browser = await chromium.launch({ headless: false });
  const page: Page = await browser.newPage();
  await page.goto(
    "https://naveenautomationlabs.com/opencart/index.php?route=account/login"
  );

  // locators
  const emailId: Locator = await page.locator("#input-email");
  const password: Locator = await page.locator("#input-password");
  const loginButton: Locator = await page.locator('[value="Login"]');

  await emailId.fill("pwtest@opencart.com");
  await password.fill("playwright123");
  await loginButton.click();

  //verify title
  const title = await page.title();
  console.log("Title is: " + title);

  //take screenshot
  await page.screenshot({ path: "homepage.png" });
  expect(title).toEqual("My Account");

  // close browser
  await browser.close();
});
