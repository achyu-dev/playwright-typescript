Playwright is a simple automation library primarily used in web automation. It bundles est runner, assertions, isolation, parallelization and rich tooling. Playwright supports Chromium, [WebKit](https://webkit.org/) and Firefox on Windows, Linux and macOS, locally or in CI, headless or headed, with native mobile emulation for Chrome (Android) and Mobile Safari.

In order to use Playwright with TS, you would need two things -
1. Node - the latest LTS version 24.11.1 (LTS)
2. Visual Studio Code - IDE to code and write tests

Follow the below links in order to download the same - 
1. Node JS -  https://nodejs.org/en/download
2. VS Code - https://code.visualstudio.com/

The method of download is nearly the same for all 3 platforms, Windows, Linux and MacOS.

The official documentation for Playwright is available at - 
https://playwright.dev/docs

For the purpose of this article, we will be using `pnpm` as the package manager. 

```bash
pnpm create playwright
```

Use the above command in order to install playwright. 

You can also run a test script, in playwright in the `ui` mode as below 

```bash
pnpm playwright test --ui 
```

For the below example script present in the docs - 

```ts
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {

  await page.goto('https://playwright.dev/');
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();
  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('check search', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page.locator('button.DocSearch')).toBeVisible();
});
```


![[Pasted image 20251203202621.png]]


This is called Time travel debugging (also called [UI mode](https://playwright.dev/docs/test-ui-mode))

![[Pasted image 20251203204128.png]]


You can also install the Playwright test runner extension in VS Code for easier development and writing tests using this [link](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright)

For example if you want to run your test in headless mode in Firefox,

```ts
const browser:Browser = await firefox.launch({ headless: true});
```

The test also provides amount of time consumed for test execution, for *asynchronous calls* as well, like below - 
![[Pasted image 20251203210448.png]]

Now, lets work on a simple test script 

```ts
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
```

