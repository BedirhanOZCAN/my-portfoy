import { expect, test, type Page } from "@playwright/test";

// Yönetici gerekirse dışlamak istediği hata desenlerini buraya ekler.
const disariBirakilanHatalar: RegExp[] = [];

const sahteSupabaseYolu = "https://ornek.invalid/**";
const googleFontsYolu = "https://fonts.googleapis.com/**";

function hataDisariBirakildiMi(metin: string): boolean {
  return disariBirakilanHatalar.some((desen) => desen.test(metin));
}

function hataToplayiciKur(page: Page): string[] {
  const hatalar: string[] = [];

  page.on("console", (mesaj) => {
    if (mesaj.type() !== "error") {
      return;
    }

    const metin = mesaj.text();
    if (!hataDisariBirakildiMi(metin)) {
      hatalar.push(`console.error: ${metin}`);
    }
  });

  page.on("pageerror", (hata) => {
    const metin = hata.message;
    if (!hataDisariBirakildiMi(metin)) {
      hatalar.push(`pageerror: ${metin}`);
    }
  });

  return hatalar;
}

async function agYollariniKur(page: Page): Promise<void> {
  await page.route(sahteSupabaseYolu, (rota) =>
    rota.fulfill({
      status: 200,
      contentType: "application/json",
      body: "[]",
    }),
  );

  await page.route(googleFontsYolu, (rota) =>
    rota.fulfill({
      status: 200,
      contentType: "text/css",
      body: "",
    }),
  );
}

async function sayfayiHazirla(page: Page): Promise<string[]> {
  const hatalar = hataToplayiciKur(page);
  await agYollariniKur(page);
  return hatalar;
}

async function blogPenceresiniDogrula(page: Page): Promise<void> {
  await page.goto("/#blog");
  const kart = page.locator("#blog a[href^='#blog/']").first();
  const pencere = page.getByRole("dialog");

  await kart.click();
  await expect(pencere).toBeVisible();
  await expect(pencere.locator("#blog-yazisi-baslik")).toBeVisible();

  await pencere.getByRole("button", { name: "Yazıyı kapat" }).click();
  await expect(pencere).toBeHidden();
  await expect(kart).toBeFocused();

  await kart.click();
  await expect(pencere).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(pencere).toBeHidden();
  await expect(kart).toBeFocused();
}

test.describe("mobil (375x812)", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("sayfa hatasız açılır", async ({ page }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/");
    await expect(page.locator("#hero")).toBeVisible();
    await page.waitForLoadState("networkidle");

    expect(hatalar).toEqual([]);
  });

  test("mobil menü ve bölüm geçişi çalışır", async ({ page }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/");
    const menuAcDugmesi = page.getByRole("button", { name: "Menüyü aç" });
    const menuKapatDugmesi = page.getByRole("button", { name: "Menüyü kapat" });
    const mobilMenuPaneli = page.locator("#mobil-ana-menu");
    const mobilMenu = page.getByRole("navigation", { name: "Mobil menü" });

    await menuAcDugmesi.click();
    await expect(menuKapatDugmesi).toHaveAttribute("aria-expanded", "true");
    await expect(mobilMenuPaneli).toBeVisible();

    await mobilMenu.getByRole("link", { name: "Projeler" }).click();
    await expect(mobilMenuPaneli).toBeHidden();
    await expect(page).toHaveURL(/#projeler$/);
    await expect(page.locator("#projeler")).toBeInViewport();

    await menuAcDugmesi.click();
    await expect(mobilMenuPaneli).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(mobilMenuPaneli).toBeHidden();
    await expect(menuAcDugmesi).toBeFocused();

    expect(hatalar).toEqual([]);
  });

  test("blog yazısı penceresi açılıp kapanır", async ({ page }) => {
    const hatalar = await sayfayiHazirla(page);

    await blogPenceresiniDogrula(page);

    expect(hatalar).toEqual([]);
  });
});

test.describe("masaüstü (1440x900)", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("sayfa hatasız açılır", async ({ page }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/");
    await expect(page.locator("#hero")).toBeVisible();
    await page.waitForLoadState("networkidle");

    expect(hatalar).toEqual([]);
  });

  test("ana menü ve bölüm geçişi çalışır", async ({ page }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/");
    const anaMenu = page.getByRole("navigation", { name: "Ana menü" });

    await anaMenu.getByRole("link", { name: "Blog" }).click();
    await expect(page).toHaveURL(/#blog$/);
    await expect(page.locator("#blog")).toBeInViewport();

    await anaMenu.getByRole("link", { name: "Projeler" }).click();
    await expect(page).toHaveURL(/#projeler$/);
    await expect(page.locator("#projeler")).toBeInViewport();

    expect(hatalar).toEqual([]);
  });

  test("blog yazısı penceresi açılıp kapanır", async ({ page }) => {
    const hatalar = await sayfayiHazirla(page);

    await blogPenceresiniDogrula(page);

    expect(hatalar).toEqual([]);
  });

  test.describe("hareket azaltma", () => {
    test.use({ reducedMotion: "reduce" });

    test("hareket azaltma açıkken hata yok", async ({ page }) => {
      const hatalar = await sayfayiHazirla(page);

      await page.goto("/");
      const hareketAzaltmaAcik = await page.evaluate(
        () => matchMedia("(prefers-reduced-motion: reduce)").matches,
      );
      expect(hareketAzaltmaAcik).toBe(true);

      const anaMenu = page.getByRole("navigation", { name: "Ana menü" });
      await anaMenu.getByRole("link", { name: "Blog" }).click();
      await expect(page).toHaveURL(/#blog$/);
      await expect(page.locator("#blog")).toBeInViewport();

      const kart = page.locator("#blog a[href^='#blog/']").first();
      const pencere = page.getByRole("dialog");

      await kart.click();
      await expect(pencere).toBeVisible();
      await expect(pencere.locator("#blog-yazisi-baslik")).toBeVisible();

      await pencere.getByRole("button", { name: "Yazıyı kapat" }).click();
      await expect(pencere).toBeHidden();
      await expect(kart).toBeFocused();

      expect(hatalar).toEqual([]);
    });
  });
});
