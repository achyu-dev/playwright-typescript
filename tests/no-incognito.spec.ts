import {
  test,
  expect,
  Browser,
  Page,
  Locator,
  BrowserContext,
} from "@playwright/test";
import { webkit, chromium, firefox } from "@playwright/test";

test("No Incognito test", async () => {
  //const browser: Browser = await chromium.launch({ headless: false });
  const browser: BrowserContext = await firefox.launchPersistentContext("", {
    headless: false,
    channel: "firefox",
  });

  const pages = browser.pages(); // to get all pages in the context
  console.log("Number of pages in the context:", pages.length); // 2
  let page: Page;
  if (pages.length > 0) {
    page = pages[0]!;
  } else {
    page = await browser.newPage();
  }

  await page.goto(
    "https://naveenautomationlabs.com/opencart/index.php?route=account/register"
  );

  await page.locator('id="input-firstname"').fill("Naveen");
  await page.locator('id="input-lastname"').fill("Automation");
});
