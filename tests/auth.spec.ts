import {
  test,
  expect,
  Browser,
  Page,
  Locator,
  BrowserContext,
} from "@playwright/test";
import { webkit, chromium, firefox } from "@playwright/test";

test("Authentication test", async () => {
  const browser: Browser = await chromium.launch({ headless: false });
  const context: BrowserContext = await browser.newContext();
  const page: Page = await context.newPage();

  const username = "admin";
  const password = "admin";

  const authHeader = createAuthHeader(username, password);
  page.setExtraHTTPHeaders({
    Authorization: authHeader,
  });

  await page.goto("https://the-internet.herokuapp.com/basic_auth");
  await context.close();
  await browser.close();

  // await new Promise(() => {}); // to keep the browsers open for observation
});

function createAuthHeader(username: any, password: any) {
  return "Basic " + btoa(username + ":" + password);
}
