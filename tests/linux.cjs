// Use the same offline file and Chrome on developer machines and Ubuntu CI.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright-core");

const game = pathToFileURL(path.resolve(__dirname, "../dist/index.html")).href;
const schedule = [
  [1, "home"],
  [200, "work"],
  [620, "coffee"],
  [710, "home"],
];
const people = ["Emine", "Cemil", "Naciye", "Salih", "Murat"];
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

function seed(time) {
  localStorage.setItem("yenikoy_save_1", JSON.stringify({ time, money: 1250, season: 1 }));
}

async function checkTime(page, mode, time, phase) {
  const label = mode + " • " + time + " sn • " + phase;
  await page.click("#play");
  await page.waitForSelector("#ui");
  await page.keyboard.press("k");
  const rows = page.locator('.v-list button[data-key^="place"]');
  await rows.first().waitFor();
  const positions = await rows.evaluateAll((buttons) =>
    buttons.map((button) => ({
      key: button.dataset.key,
      name: button.textContent,
      phase: button.dataset.phase,
      x: parseFloat(button.dataset.x),
      z: parseFloat(button.dataset.z),
    })),
  );
  assert.equal(positions.length, people.length, label);
  const residents = people.map((name, i) => {
    const person = positions.find((p) => p.key === "place" + i);
    assert.ok(person?.name.includes(name), label + " • " + name);
    assert.equal(person.phase, phase, label + " • " + name);
    assert.ok(Number.isFinite(person.x) && Number.isFinite(person.z), label + " • " + name);
    return { x: person.x, z: person.z };
  });

  // Confirm that navigation and interaction agree with the book, not just its text.
  await page.click('.v-list button[data-key="place0"]');
  await page.locator("#action").filter({ hasText: "Konuş" }).waitFor();
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem("yenikoy_save_1")));
  assert.ok(save.time >= time && save.time < time + 10, label + " • kayıt saati");
  assert.ok(distance(save.last, residents[0]) < 6, label + " • Emine’ye ulaşım");
  await page.keyboard.press("e");
  await page.locator("#overlay h1").filter({ hasText: "Emine" }).waitFor();
  await page.click("#close");
  await page.click("#settings");
  await page.click('#overlay [data-key="home"]');
  await page.waitForSelector("#intro");
  return residents;
}

async function checkMode(browser, mode) {
  const page = await browser.newPage({ viewport: { width: 1024, height: 640 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  try {
    await page.addInitScript(seed, schedule[0][0]);
    await page.goto(game + "?mode=" + mode, { timeout: 60000 });
    await page.waitForSelector("#play", { timeout: 30000 });
    assert.equal(await page.locator("body").getAttribute("data-mode"), mode);
    const results = [];
    for (const [time, phase] of schedule) {
      // Replace the save only in the main menu, while autosave is paused.
      if (results.length) await page.evaluate(seed, time);
      results.push(await checkTime(page, mode, time, phase));
    }
    const [morning, work, coffee, night] = results;
    for (const [i, name] of people.entries()) {
      assert.ok(distance(morning[i], work[i]) > 1, mode + " • " + name + " işe gitmedi");
      assert.ok(distance(morning[i], night[i]) < 1, mode + " • " + name + " evine dönmedi");
    }
    assert.ok(distance(work[0], coffee[0]) > 1, mode + " • Emine kahveye gitmedi");
    await page.evaluate(seed, 1);
    await page.click("#play");
    await page.click("#village");
    const key = (k) => page.click('#overlay [data-key="' + k + '"]');
    await key("clock");
    await key(32);
    assert.equal(await page.locator('.v-list [data-phase="walk"]').count(), 5);
    await key("place0");
    await key("wait");
    await page.click("#village");
    await key("clock");
    await key(620);
    await key("serve");
    await key("play");
    for (let i = 0; i < 5; i++) await key(0);
    await key("ok");
    const state = await page.evaluate(() => JSON.parse(localStorage.getItem("yenikoy_save_1")));
    assert.equal(state.village.rounds, 1);
    assert.equal(state.village.bestTea, 1);
    await page.click("#village");
    assert.equal(await page.locator('#overlay [data-key="serve"]').count(), 0);
    await key("photo");
    assert.ok(await page.locator(".souvenir").evaluate((a) => a.href.startsWith("data:image/png")));
    assert.deepEqual(errors, []);
    return results;
  } finally {
    await page.close();
  }
}

test("Köy halkının ev, iş ve kahve konumları 2D ve 3D'de eşleşir", async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }),
    headless: true,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const flat = await checkMode(browser, "2d");
    const world = await checkMode(browser, "3d");
    for (const [step, [time]] of schedule.entries()) {
      for (const [i, name] of people.entries()) {
        assert.ok(distance(flat[step][i], world[step][i]) < 1, name + " • " + time + " sn");
      }
    }
  } finally {
    await browser.close();
  }
});
