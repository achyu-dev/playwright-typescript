import { test, expect, Browser, Page, Locator, BrowserContext } from "@playwright/test";
import { webkit, chromium, firefox } from "@playwright/test";

test("Context test", async () => {
  const browser: Browser = await chromium.launch({ headless: false });
  const context1:BrowserContext = await browser.newContext();

  const page1:Page = await context1.newPage();
  
  //browser 1
  await page1.goto(
    "https://naveenautomationlabs.com/opencart/index.php?route=account/login"
  );

  // locators
  const emailId1: Locator = await page1.locator("#input-email");
  const password1: Locator = await page1.locator("#input-password");
  const loginButton1: Locator = await page1.locator('[value="Login"]');

  await emailId1.fill("pwtest@opencart.com");
  await password1.fill("playwright123");
  await loginButton1.click();

  // browser 2
  const context2:BrowserContext = await browser.newContext();

  const page2:Page = await context2.newPage();
  
  //browser 1
  await page2.goto(
    "https://naveenautomationlabs.com/opencart/index.php?route=account/login"
  );

  // locators
  const emailId2: Locator = await page2.locator("#input-email");
  const password2: Locator = await page2.locator("#input-password");
  const loginButton2: Locator = await page2.locator('[value="Login"]');

  await emailId2.fill("userpw@pw.com");
  await password2.fill("Test@123");
  await loginButton2.click();

  await context1.close();
  await context2.close();
  await browser.close();

  // await new Promise(() => {}); // to keep the browsers open for observation
});