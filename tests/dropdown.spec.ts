import { test, expect, Browser, Page, Locator } from "@playwright/test";
import { webkit, chromium, firefox } from "@playwright/test";

test("Locator test", async () => {
  const browser: Browser = await chromium.launch({ headless: false });
  const page: Page = await browser.newPage();
  await page.goto("https://www.magupdate.co.uk/magazine-subscription/phrr");

  const countryDropdown = "select#Contact_CountryCode";
  //   await page.selectOption(countryDropdown, {
  //     value: "AD",
  //   });

  //   await page.selectOption(countryDropdown, {
  //     label: "Australia",
  //   });

  await page.selectOption(countryDropdown, {
    index: 10,
  });

  const allOptions = await page.$$(countryDropdown + " > option");
  console.log("Total options: " + allOptions.length);

  for (const e of allOptions) {
    const text = await e.textContent();
    //console.log(text);
    if (text == "India") {
      await page.selectOption(countryDropdown, {
        label: text,
      });
      break;
    }
  }

  await page.waitForTimeout(15000);
});
