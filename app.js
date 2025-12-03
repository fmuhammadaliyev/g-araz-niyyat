import puppeteer from "puppeteer";

async function scrapeData() {
  const browser = await puppeteer.launch({
    headless: false,
    args: ["--disable-notifications"],
  });

  const page = await browser.newPage();

  await page.goto("https://quotes.toscrape.com/js/");
  await page.waitForSelector(".quote");

  const storage = [];

  let step = 1;

  while (true) {
    console.log(`▶ Sahifa: ${step}`);

    const items = await page.$$eval(".quote", (blocks) =>
      blocks.map((el) => ({
        text: el.querySelector(".text")?.innerText || "",
        author: el.querySelector(".author")?.innerText || "",
        tags: [...el.querySelectorAll(".tag")].map((t) => t.innerText),
      }))
    );

    storage.push(...items);

    const nextButton = await page.$(".next a");
    if (!nextButton) break;

    await Promise.all([page.waitForNavigation(), nextButton.click()]);

    step++;
  }

  console.log("\n📌 JAMI TOPILGAN:", storage.length);

  storage.forEach((item, i) => {
    console.log(`\n${i + 1})`, item);
  });
}

scrapeData();
