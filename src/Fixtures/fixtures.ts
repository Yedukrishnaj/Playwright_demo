import { test as base } from "@playwright/test";

//import all pages
//EX:
// import LoginPage from "../pages/";
import getStartedPage from "../Pages/getStarted";

// Extend basic test by providing a two new fixtures (our page object pages)
// export const test = base.extend<{
//     loginPage: LoginPage;
//   }>({
//     // Define a fixture. Note that it can use built-in fixture "page"
//     loginPage: async ({ page }, use) => {
//       await use(new LoginPage(page));
//     },
// });

export const test = base.extend<{
  GetStartedPage: getStartedPage;
}>({
  // Define a fixture. Note that it can use built-in fixture "page"
  GetStartedPage: async ({ page }, use) => {
    await use(new getStartedPage(page));
  },
});
