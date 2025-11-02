import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "parallel" });

test.describe("API Test", () => {
  test("API test-1", async ({ request }) => {
    const response = await request.get(
      "https://automationexercise.com/api/productsList",
      {
        data: {},
      }
    );
    const body = await response.json();
    await expect(body.responseCode).toBe(200);
  });
  test.skip("API test-5", async ({ request }) => {
    const response = await request.post(
      " https://automationexercise.com/api/searchProduct",
      {
        params: {
          search_product: "jean",
        },
      }
    );
    const body = await response.json();
    console.log(body);
    await expect(body.responseCode).toBe(200);
  });
  test("API test-7", async ({ request }) => {
    const response = await request.get(
      " https://automationexercise.com/api/getUserDetailByEmail",
      {
        params: {
          email: process.env.Email!,
          password: process.env.PASSword!,
        },
      }
    );
    const body = await response.json();
    // console.log(body);
    await expect(response.status()).toBe(200);
  });
  test.skip("API test-8", async ({ request }) => {
    const response = await request.post(
      "https://automationexercise.com/api/createAccount",
      {
        params: {
          name: "John",
          title: "Mr",
          birth_date: "11",
          birth_month: "11",
          birth_year: "2222",
          firstname: "John",
          lastname: "wss",
          company: "dasda",
          address1: "dsad",
          address2: "ads",
          country: "saddSA",
          zipcode: "43214321",
          state: "ADS",
          city: "ASDSA",
          mobile_number: "432432",
          email: "Johndoe@test.com",
          password: process.env.PASSword!,
        },
      }
    );
    const body = await response.json();
    // console.log(body);
    await expect(response.status()).toBe(201);
  });
});
