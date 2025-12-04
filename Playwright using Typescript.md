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

## Browser Context

Browser Context is essentially like your instance of the browser, typically present as an incognito window. It has its own session, cookies etc., You can also handle authentication for each context.

![[Pasted image 20251204122801.png]]
Above diagram shows schematically how context works. 

The below script shows how two different users are logged in, using two browser contexts

```ts
import { test, expect, Browser, Page, Locator, BrowserContext } from "@playwright/test";
import { webkit, chromium, firefox } from "@playwright/test";

test("Logon test", async () => {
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

  await browser.close();
});
```

Both have its cache, cookies, session states, etc.,

## Handling Authentication Popups

Internally, when auth popups are shown, the username + password is converted to `Base64` format

![[Pasted image 20251204125105.png]]

Here, basic authentication is used for learning purposes.

Bearer tokens can be appended to the `setExtraHTTPHeaders` method

```ts
import { test, expect, Browser, Page, Locator, BrowserContext } from "@playwright/test";
import { webkit, chromium, firefox } from "@playwright/test";

test("Authentication test", async () => {
  const browser: Browser = await chromium.launch({ headless: false });
  const context:BrowserContext = await browser.newContext();
  const page:Page = await context.newPage();

  const username = "admin";
  const password = "admin";

  const authHeader = 'Basic ' + btoa(username + ":" + password);
  page.setExtraHTTPHeaders({
    'Authorization': authHeader
  });

  await page.goto("https://the-internet.herokuapp.com/basic_auth");

  await context.close();
  await browser.close();

 // await new Promise(() => {}); // to keep the browsers open for observation
});
```

You can also create separate function to create the `headers`

```ts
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
```


## Locators in Playwright

In order to write a test script based on the `id` : 

```ts
await page.goto(
    "https://naveenautomationlabs.com/opencart/index.php?route=account/register"
);

  // 1. ID: unique
const firstName: Locator = page.locator("id=input-firstname");
const lastName: Locator = page.locator("id=input-lastname");

await firstName.fill("John");
await lastName.fill("Doe");
```

Now, you can also use `class` for instance, on the logo

```ts
const logo:Locator = page.locator(".img-responsive");
//const logo:Locator = page.locator("class=img-responsive"); // will not work
const logoexist:Boolean = await logo.isEnabled();
console.log("Logo is visible: " + logoexist);
```

You can also, use a text selector that contains specific text -

```ts
const header: Locator = page.locator("text=Register Account");
const headerExists: Boolean = await header.isEnabled();
console.log("Header is visible: " + headerExists);
```


Next, let us see how we can use CSS Selectors

```ts
const email: Locator = page.locator("css=input#input-email");
const phone: Locator = page.locator("css=input#input-telephone");
const emailExists: Boolean = await email.isEnabled();
const phoneExists: Boolean = await phone.isEnabled();
console.log("Email field is visible: " + emailExists);
console.log("Phone field is visible: " + phoneExists);

await email.fill("john.doe@example.com");
await phone.fill("1234567890");
```

It is not mandatory to write `css=`. Playwright is capable of identifiying its a CSS Selector
```diff
- const email: Locator = page.locator("css=input#input-email");
+ const email: Locator = page.locator("input#input-email");
```


Next, we can use `XPath` (HTML path) -

```ts
const password: Locator = page.locator("xpath=//input[@id='input-password']");
const searchBox: Locator = page.locator(
"xpath=//input[@name='search' and @type='text']"
);
// double quote outside and single quote inside, can be vice versa as well

await password.fill("Password123");
await searchBox.fill("HP Elitebook Pro");
```


As in CSS selectors, you can remove `xpath=` as well, as Playwright is capable of identifying its a `XPath` Selector

Coming to the next set of Selectors, 

`Data-test-id` Selector - which is commonly used in React Applications where developers provide `test-id` 

```jsx
<button data-testid="directions">Itinéraire</button>
```

For example if such an input is present in the DOM structure, you can locate the test ID using - 

```ts
await page.getByTestId('directions').click();
```


More info is available at the [Locate by test-id Playwright docs](https://playwright.dev/docs/locators#locate-by-test-id)


