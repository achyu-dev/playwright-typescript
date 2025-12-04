import { test, expect, Browser, Page, Locator } from "@playwright/test";
import { webkit, chromium, firefox } from "@playwright/test";

test("Locator test", async () => {
  const browser: Browser = await chromium.launch({ headless: false });
  const page: Page = await browser.newPage();
  await page.goto(
    "https://naveenautomationlabs.com/opencart/index.php?route=account/register"
  );

  // create locator + perform action (click, fill, check visibility etc)

  // 1. ID: unique
  const firstName: Locator = page.locator("id=input-firstname");
  const lastName: Locator = page.locator("id=input-lastname");

  await firstName.fill("John");
  await lastName.fill("Doe");

  // 2. Class Name - its a CSS selector
  const logo: Locator = page.locator(".img-responsive");
  //const logo:Locator = page.locator("class=img-responsive"); // will not work
  const logoexist: Boolean = await logo.isEnabled();
  console.log("Logo is visible: " + logoexist);

  // 3. Text Selector
  const header: Locator = page.locator("text=Register Account");
  const headerExists: Boolean = await header.isEnabled();
  console.log("Header is visible: " + headerExists);

  // 4. CSS Selector
  const email: Locator = page.locator("css=input#input-email");
  const phone: Locator = page.locator("css=input#input-telephone");
  const emailExists: Boolean = await email.isEnabled();
  const phoneExists: Boolean = await phone.isEnabled();
  console.log("Email field is visible: " + emailExists);
  console.log("Phone field is visible: " + phoneExists);

  await email.fill("john.doe@example.com");
  await phone.fill("1234567890");

  // 5. XPath Selector
  const password: Locator = page.locator("xpath=//input[@id='input-password']");
  const searchBox: Locator = page.locator(
    "xpath=//input[@name='search' and @type='text']"
  );
  // double quote outside and single quote inside, can be vice versa as well

  await password.fill("Password123");
  await searchBox.fill("HP Elitebook Pro");

  await browser.close();
});
