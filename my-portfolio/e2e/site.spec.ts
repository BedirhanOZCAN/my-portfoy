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

type Konumlayici = ReturnType<Page["locator"]>;

type KartBilgisi = {
  baslik: string;
  spanMetinleri: string[];
};

const tumuEtiketi = "Tümü";
const filtreGrubuAdi = "Etikete göre filtrele";

function blogBolumuAl(sayfa: Page): Konumlayici {
  return sayfa.locator("#blog");
}

function filtreSatiriAl(blogBolumu: Konumlayici): Konumlayici {
  return blogBolumu.getByRole("group", { name: filtreGrubuAdi });
}

function tumuDugmesiAl(filtreSatiri: Konumlayici): Konumlayici {
  return filtreSatiri.getByRole("button", {
    name: tumuEtiketi,
    exact: true,
  });
}

function baslikBaglantisiAl(
  blogBolumu: Konumlayici,
  baslik: string,
): Konumlayici {
  return blogBolumu
    .locator("article h3")
    .getByRole("link", { name: baslik, exact: true });
}

async function etiketAdlariniOku(
  filtreSatiri: Konumlayici,
): Promise<string[]> {
  const dugmeler = filtreSatiri.getByRole("button");
  const dugmeMetinleri = (await dugmeler.allTextContents()).map((metin) =>
    metin.trim(),
  );

  expect(dugmeMetinleri[0]).toBe(tumuEtiketi);
  const etiketler = dugmeMetinleri.slice(1);
  expect(etiketler.length).toBeGreaterThan(0);

  return etiketler;
}

async function kartBilgileriniOku(
  blogBolumu: Konumlayici,
): Promise<KartBilgisi[]> {
  const kartlar = blogBolumu.locator("article");
  await expect(kartlar.first()).toBeVisible();
  const kartSayisi = await kartlar.count();
  const bilgiler: KartBilgisi[] = [];

  for (let indeks = 0; indeks < kartSayisi; indeks += 1) {
    const kart = kartlar.nth(indeks);
    const baslikMetni = await kart
      .locator("h3 a[href^='#blog/']")
      .textContent();
    const baslik = baslikMetni?.trim() ?? "";
    expect(baslik.length).toBeGreaterThan(0);

    const spanMetinleri = (await kart.locator("span").allTextContents()).map(
      (metin) => metin.trim(),
    );
    bilgiler.push({ baslik, spanMetinleri });
  }

  return bilgiler;
}

async function kartlarinEtkinOpakliginiDogrula(
  blogBolumu: Konumlayici,
  beklenenSayi: number,
): Promise<void> {
  const kartlar = blogBolumu.locator("article");
  await expect(kartlar).toHaveCount(beklenenSayi);

  for (let indeks = 0; indeks < beklenenSayi; indeks += 1) {
    const kart = kartlar.nth(indeks);
    await expect(kart).toBeVisible();
    await kart.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        kart.evaluate((oge) => {
          let etkinOpaklik = 1;
          let guncel: Element | null = oge;

          while (guncel) {
            const opaklik = Number.parseFloat(getComputedStyle(guncel).opacity);
            etkinOpaklik *= Number.isNaN(opaklik) ? 0 : opaklik;

            if (guncel.id === "blog") {
              break;
            }
            guncel = guncel.parentElement;
          }

          return etkinOpaklik;
        }),
      )
      .toBe(1);
  }
}

async function kartDurumunuDogrula(
  blogBolumu: Konumlayici,
  beklenenBasliklar: string[],
  dislananBasliklar: string[],
): Promise<void> {
  await expect(blogBolumu.locator("article")).toHaveCount(
    beklenenBasliklar.length,
  );

  for (const baslik of beklenenBasliklar) {
    await expect(baslikBaglantisiAl(blogBolumu, baslik)).toBeVisible();
  }

  for (const baslik of dislananBasliklar) {
    await expect(baslikBaglantisiAl(blogBolumu, baslik)).toHaveCount(0);
  }

  await kartlarinEtkinOpakliginiDogrula(blogBolumu, beklenenBasliklar.length);
}

async function varsayilanFiltreDurumunuDogrula(sayfa: Page): Promise<void> {
  const blogBolumu = blogBolumuAl(sayfa);
  const filtreSatiri = filtreSatiriAl(blogBolumu);
  const tumuDugmesi = tumuDugmesiAl(filtreSatiri);

  await expect(filtreSatiri).toBeVisible();
  await expect(tumuDugmesi).toHaveAttribute("aria-pressed", "true");

  const etiketler = await etiketAdlariniOku(filtreSatiri);
  await expect(
    filtreSatiri.locator("button[aria-pressed='false']"),
  ).toHaveCount(etiketler.length);

  const kartBilgileri = await kartBilgileriniOku(blogBolumu);
  const toplamKartSayisi = kartBilgileri.length;
  expect(toplamKartSayisi).toBeGreaterThan(0);

  await expect(blogBolumu.locator("article")).toHaveCount(toplamKartSayisi);
  await expect(blogBolumu.locator("article h3 a[href^='#blog/']")).toHaveCount(
    toplamKartSayisi,
  );

  for (const kartBilgisi of kartBilgileri) {
    await expect(
      baslikBaglantisiAl(blogBolumu, kartBilgisi.baslik),
    ).toBeVisible();
  }

  await kartlarinEtkinOpakliginiDogrula(blogBolumu, toplamKartSayisi);
}

async function tumEtiketleriFiltreleyipDogrula(sayfa: Page): Promise<void> {
  const blogBolumu = blogBolumuAl(sayfa);
  const filtreSatiri = filtreSatiriAl(blogBolumu);
  const tumuDugmesi = tumuDugmesiAl(filtreSatiri);

  await expect(filtreSatiri).toBeVisible();
  await expect(tumuDugmesi).toHaveAttribute("aria-pressed", "true");

  const etiketler = await etiketAdlariniOku(filtreSatiri);
  const baslangicKartlari = await kartBilgileriniOku(blogBolumu);
  const tumBasliklar = baslangicKartlari.map((kart) => kart.baslik);

  for (const etiket of etiketler) {
    const beklenenBasliklar = baslangicKartlari
      .filter((kart) => kart.spanMetinleri.includes(etiket))
      .map((kart) => kart.baslik);
    const dislananBasliklar = baslangicKartlari
      .filter((kart) => !kart.spanMetinleri.includes(etiket))
      .map((kart) => kart.baslik);

    expect(beklenenBasliklar.length).toBeGreaterThan(0);

    const etiketDugmesi = filtreSatiri.getByRole("button", {
      name: etiket,
      exact: true,
    });
    await etiketDugmesi.click();

    await expect(etiketDugmesi).toHaveAttribute("aria-pressed", "true");
    await expect(tumuDugmesi).toHaveAttribute("aria-pressed", "false");
    await expect(
      filtreSatiri.locator("button[aria-pressed='true']"),
    ).toHaveCount(1);
    await expect(sayfa).toHaveURL(/#blog$/);

    await kartDurumunuDogrula(
      blogBolumu,
      beklenenBasliklar,
      dislananBasliklar,
    );

    await tumuDugmesi.click();

    await expect(tumuDugmesi).toHaveAttribute("aria-pressed", "true");
    await expect(etiketDugmesi).toHaveAttribute("aria-pressed", "false");
    await expect(sayfa).toHaveURL(/#blog$/);

    await kartDurumunuDogrula(blogBolumu, tumBasliklar, []);
  }
}

async function klavyeIleFiltreyiDogrula(sayfa: Page): Promise<void> {
  const blogBolumu = blogBolumuAl(sayfa);
  const filtreSatiri = filtreSatiriAl(blogBolumu);
  const tumuDugmesi = tumuDugmesiAl(filtreSatiri);

  await expect(filtreSatiri).toBeVisible();
  await expect(tumuDugmesi).toHaveAttribute("aria-pressed", "true");

  const etiketler = await etiketAdlariniOku(filtreSatiri);
  const baslangicKartlari = await kartBilgileriniOku(blogBolumu);
  const tumBasliklar = baslangicKartlari.map((kart) => kart.baslik);

  const ilkEtiket = etiketler[0];
  if (!ilkEtiket) {
    throw new Error("En az bir etiket düğmesi bulunmalı.");
  }

  const ilkEtiketDugmesi = filtreSatiri.getByRole("button", {
    name: ilkEtiket,
    exact: true,
  });
  const beklenenBasliklar = baslangicKartlari
    .filter((kart) => kart.spanMetinleri.includes(ilkEtiket))
    .map((kart) => kart.baslik);
  const dislananBasliklar = baslangicKartlari
    .filter((kart) => !kart.spanMetinleri.includes(ilkEtiket))
    .map((kart) => kart.baslik);

  expect(beklenenBasliklar.length).toBeGreaterThan(0);

  await tumuDugmesi.focus();
  await expect(tumuDugmesi).toBeFocused();

  await sayfa.keyboard.press("Tab");
  await expect(ilkEtiketDugmesi).toBeFocused();

  await sayfa.keyboard.press("Enter");
  await expect(ilkEtiketDugmesi).toHaveAttribute("aria-pressed", "true");
  await expect(tumuDugmesi).toHaveAttribute("aria-pressed", "false");
  await expect(sayfa).toHaveURL(/#blog$/);

  await kartDurumunuDogrula(blogBolumu, beklenenBasliklar, dislananBasliklar);

  await sayfa.keyboard.press("Shift+Tab");
  await expect(tumuDugmesi).toBeFocused();

  await sayfa.keyboard.press("Space");
  await expect(tumuDugmesi).toHaveAttribute("aria-pressed", "true");
  await expect(ilkEtiketDugmesi).toHaveAttribute("aria-pressed", "false");
  await expect(sayfa).toHaveURL(/#blog$/);

  await kartDurumunuDogrula(blogBolumu, tumBasliklar, []);
}

test.describe("blog etiket filtresi - mobil (375x812)", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("varsayılan durumda tüm kartlar ve filtre satırı görünür", async ({
    page,
  }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/#blog");
    await varsayilanFiltreDurumunuDogrula(page);

    expect(hatalar).toEqual([]);
  });

  test("her etiket filtreler ve Tümü ile tüm kartlar geri gelir", async ({
    page,
  }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/#blog");
    await tumEtiketleriFiltreleyipDogrula(page);

    expect(hatalar).toEqual([]);
  });

  test("klavye ile etiket seçilip Tümü ile sıfırlanır", async ({ page }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/#blog");
    await klavyeIleFiltreyiDogrula(page);

    expect(hatalar).toEqual([]);
  });
});

test.describe("blog etiket filtresi - masaüstü (1440x900)", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("varsayılan durumda tüm kartlar ve filtre satırı görünür", async ({
    page,
  }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/#blog");
    await varsayilanFiltreDurumunuDogrula(page);

    expect(hatalar).toEqual([]);
  });

  test("her etiket filtreler ve Tümü ile tüm kartlar geri gelir", async ({
    page,
  }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/#blog");
    await tumEtiketleriFiltreleyipDogrula(page);

    expect(hatalar).toEqual([]);
  });

  test("klavye ile etiket seçilip Tümü ile sıfırlanır", async ({ page }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/#blog");
    await klavyeIleFiltreyiDogrula(page);

    expect(hatalar).toEqual([]);
  });
});

test.describe("blog etiket filtresi - hareket azaltma (1440x900)", () => {
  test.use({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });

  test("hareket azaltma açıkken etiket filtresi çalışır", async ({ page }) => {
    const hatalar = await sayfayiHazirla(page);

    await page.goto("/#blog");

    const hareketAzaltmaAcik = await page.evaluate(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    expect(hareketAzaltmaAcik).toBe(true);

    const blogBolumu = blogBolumuAl(page);
    const filtreSatiri = filtreSatiriAl(blogBolumu);
    const tumuDugmesi = tumuDugmesiAl(filtreSatiri);

    await expect(filtreSatiri).toBeVisible();
    await expect(tumuDugmesi).toHaveAttribute("aria-pressed", "true");

    const etiketler = await etiketAdlariniOku(filtreSatiri);
    const baslangicKartlari = await kartBilgileriniOku(blogBolumu);
    const tumBasliklar = baslangicKartlari.map((kart) => kart.baslik);

    const secilecekEtiket =
      etiketler.find((etiket) =>
        baslangicKartlari.some((kart) => !kart.spanMetinleri.includes(etiket)),
      ) ?? etiketler[0];
    if (!secilecekEtiket) {
      throw new Error("En az bir etiket düğmesi bulunmalı.");
    }

    const beklenenBasliklar = baslangicKartlari
      .filter((kart) => kart.spanMetinleri.includes(secilecekEtiket))
      .map((kart) => kart.baslik);
    const dislananBasliklar = baslangicKartlari
      .filter((kart) => !kart.spanMetinleri.includes(secilecekEtiket))
      .map((kart) => kart.baslik);

    expect(beklenenBasliklar.length).toBeGreaterThan(0);

    const etiketDugmesi = filtreSatiri.getByRole("button", {
      name: secilecekEtiket,
      exact: true,
    });
    await etiketDugmesi.click();

    await expect(etiketDugmesi).toHaveAttribute("aria-pressed", "true");
    await expect(tumuDugmesi).toHaveAttribute("aria-pressed", "false");
    await expect(page).toHaveURL(/#blog$/);

    await kartDurumunuDogrula(
      blogBolumu,
      beklenenBasliklar,
      dislananBasliklar,
    );

    await tumuDugmesi.click();

    await expect(tumuDugmesi).toHaveAttribute("aria-pressed", "true");
    await expect(etiketDugmesi).toHaveAttribute("aria-pressed", "false");
    await expect(page).toHaveURL(/#blog$/);

    await kartDurumunuDogrula(blogBolumu, tumBasliklar, []);

    expect(hatalar).toEqual([]);
  });
});
