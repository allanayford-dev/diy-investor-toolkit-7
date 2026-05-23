import { test, expect } from "@playwright/test";

test.describe("MVP flows", () => {
  test.beforeEach(async ({ request }) => {
    await request.post("/api/v1/test/reset");
  });

  test("international stock ELHA appears on investment dashboard", async ({
    page,
  }) => {
    await page.goto("/positions");
    await page.getByTestId("stock-ticker").fill("ELHA");
    await page.getByTestId("stock-suffix").fill(".AT");
    await page.getByTestId("stock-shares").fill("7");
    await page.getByTestId("stock-price").fill("1.9");
    const responsePromise = page.waitForResponse(
      (r) =>
        r.url().includes("/api/v1/positions") &&
        r.request().method() === "POST"
    );
    await page.getByTestId("stock-submit").click();
    const response = await responsePromise;
    expect(response.status()).toBe(201);
    await page.goto("/");
    await expect(page.getByText("Portfolio value")).toBeVisible();
    await expect(page.getByText("ELHA.AT").first()).toBeVisible();
  });

  test("cash position updates allocation dashboard", async ({ page }) => {
    await page.goto("/positions");
    await page.getByPlaceholder("Cash balance (e.g. 7000)").fill("7000");
    const responsePromise = page.waitForResponse(
      (r) =>
        r.url().includes("/api/v1/portfolio/cash") &&
        r.request().method() === "PATCH"
    );
    await page.getByRole("button", { name: "Update" }).click();
    expect((await responsePromise).status()).toBe(200);
    await page.goto("/");
    await expect(page.getByText("Cash position")).toBeVisible();
    await expect(page.locator("h3", { hasText: "$7000" }).first()).toBeVisible();
  });

  test("BTC crypto updates allocation chart", async ({ page }) => {
    await page.goto("/crypto");
    await page.getByPlaceholder("Asset (BTC, ETH)").fill("BTC");
    await page.getByPlaceholder("Amount").fill("0.5");
    await page.getByPlaceholder("Purchase price").fill("50000");
    const responsePromise = page.waitForResponse(
      (r) =>
        r.url().includes("/api/v1/crypto") && r.request().method() === "POST"
    );
    await page.getByRole("button", { name: "Add crypto" }).click();
    expect((await responsePromise).status()).toBe(201);
    await page.goto("/");
    await expect(page.getByText("BTC").first()).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Allocation \(Stocks \/ Crypto \/ Cash\)/ })
    ).toBeVisible();
  });

  test("monthly recording appears on dividend dashboard", async ({ page }) => {
    await page.goto("/recordings");
    const month = "2024-05";
    await page.getByPlaceholder("YYYY-MM").fill(month);
    await page.getByPlaceholder("Dividend payments").fill("150");
    await page.getByPlaceholder("Portfolio value").fill("10000");
    await page.getByPlaceholder("Projected annual income").fill("500");
    const responsePromise = page.waitForResponse(
      (r) =>
        r.url().includes("/api/v1/dividends/recordings") &&
        r.request().method() === "POST"
    );
    await page.getByRole("button", { name: "Save recording" }).click();
    expect((await responsePromise).status()).toBe(201);
    await page.goto("/dividends");
    await expect(page.getByText(month).first()).toBeVisible();
    await expect(page.getByText("$150").first()).toBeVisible();
  });
});

test.describe("Phase 2+ (skipped)", () => {
  test.skip("currency switch to EUR", async () => {});
  test.skip("watchlist PEP MOS buy signal", async () => {});
  test.skip("DRIP toggle projection", async () => {});
  test.skip("bulk CSV import", async () => {});
  test.skip("daily dividend calendar May 15", async () => {});
});
