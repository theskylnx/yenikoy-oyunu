// node desktop/smoke.cjs [web] — use the packaged runtime or extract the offline ZIP.
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium, _electron } = require("playwright-core");

const web = process.argv[2] === "web";
const windows = process.platform === "win32";
const root = path.resolve(__dirname, "..");
const executablePath = path.join(root, "release", windows ? "win32-x64/Yenikoy.exe" : "linux-x64/Yenikoy");
const folder = path.join(root, ".devtools/offline");
if (web) {
  fs.mkdirSync(folder, {recursive:true});
  const zip = path.join(root, "dist/Yenikoy-Cevrimdisi.zip");
  if (windows) execFileSync("tar.exe", ["-xf", zip, "-C", folder]);
  else execFileSync("unzip", ["-oq", zip, "-d", folder]);
}
async function run(forced) {
  const args = ["--enable-unsafe-swiftshader"];
  const app = web ? await chromium.launch({channel:"chrome",args}) :
    await _electron.launch({executablePath, args: forced ? [...args, "--2d"] : args,
      env:{ ...process.env, YENIKOY_SMOKE:"1" }});
  let p;
  try {
    p = web ? await app.newPage({offline:true, acceptDownloads:true, viewport:{width:390,height:844},
      isMobile:true, hasTouch:true, deviceScaleFactor:2}) : await app.firstWindow();
    const errors = [];
    p.on("pageerror", e => errors.push(e.stack));
    p.setDefaultTimeout(15000);
    if (web) await p.goto(pathToFileURL(path.join(folder, "index.html")).href + (forced?"?mode=2d":""));
    else {
      await app.evaluate(({BrowserWindow}) => BrowserWindow.getAllWindows()[0].webContents.setBackgroundThrottling(false));
      // Electron's session network emulation blocks requests, but does not update
      // Blink's navigator.onLine. Apply the corresponding offline state in the page.
      await p.context().setOffline(true);
    }
    const tap = sel => p.locator(sel)[web?"tap":"click"]();
    const key = k => tap('#overlay main [data-key="' + k + '"]');
    const save = slot => p.evaluate(i=>JSON.parse(localStorage.getItem("yenikoy_save_" + i)), slot);
    await p.waitForSelector("body[data-mode] #play");
    assert.equal(await p.evaluate(()=>navigator.onLine), false);
    const mode = await p.locator("body").getAttribute("data-mode");
    console.log(web?"Mobile Chrome":"Electron", forced?"forced":"auto", mode, "offline");
    if (forced || web) assert.equal(mode, forced?"2d":"3d");
    await tap("#villageTour");
    await p.locator("#postcards strong").filter({hasText:"Yeniköy Meydanı"}).waitFor();
    await tap("#postcards button:nth-child(2)");
    await p.locator("#postcards strong").filter({hasText:"Karpuz tarlası"}).waitFor();
    await tap("#postcards button:last-child");
    assert.equal(await save(1),null);
    await tap("#play");
    await p.locator("#action").filter({hasText:"Topla"}).waitFor();
    await tap("#action");
    assert.equal((await save(1)).picked,1);
    await p.reload();
    await p.locator("#play").filter({hasText:"Devam Et"}).waitFor();
    await tap("#play");
    await p.waitForFunction(()=>document.querySelector("#nMel").textContent==="1");
    assert.equal((await save(1)).picked,1);
    console.log("Tour, harvest, reload OK");
    if (web) {
      await tap("#settings");
      await key("backup");
      const [download] = await Promise.all([p.waitForEvent("download"),key("export1")]);
      const backup = path.join(folder,"save-"+mode+".json");
      await download.saveAs(backup);
      assert.equal(JSON.parse(fs.readFileSync(backup,"utf8")).save.picked,1);
      await p.setInputFiles("#backupFile",backup);
      await key("slot2");
      await key("confirm");
      await p.locator("#overlay").waitFor({state:"hidden"});
      assert.equal((await save(2)).picked,1);
      assert.equal((await save(1)).picked,1);
      console.log("JSON transfer OK");
    }
    assert.deepEqual(errors, []);
  } catch(e) {
    if (p) console.error(await p.evaluate(()=>[document.hidden,document.body.innerText.slice(-550)]).catch(()=>""));
    throw e;
  } finally {
    await app.close();
  }
}
run(true).then(()=>run(false)).catch(e=>{console.error(e);process.exitCode=1;});
