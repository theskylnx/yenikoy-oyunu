"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { options, scripts } = require("./generate.cjs");

test("Sentetik önizleme iki platformu ayrı depolara yerleştirir", () => {
  const config = options(["--dry-run"]);
  assert.equal(config.mode, "dry");
  const docs = scripts(config);
  const { app, win, linux } = config.ids;
  assert.equal(Object.keys(docs).length, 3);
  const main = docs["app_" + app + ".vdf"];
  assert.ok(main.includes('"Preview" "1"'));
  assert.ok(main.includes('"ContentRoot" "../../../release"'));
  assert.doesNotMatch(main, /SetLive|login|password/i);
  for (const [id, folder] of [
    [win, "win32-x64"],
    [linux, "linux-x64"],
  ]) {
    const name = "depot_" + id + ".vdf";
    assert.ok(main.includes('"' + id + '" "' + name + '"'));
    assert.ok(docs[name].includes('"LocalPath" "' + folder + '/*"'));
    assert.ok(docs[name].includes('"DepotPath" "."'));
    assert.ok(docs[name].includes('"Recursive" "1"'));
  }
});
test("Kimlik denetimi geçersiz ve yinelenen değerleri reddeder", () => {
  const args = (id, w = "999999912", l = "999999913") => [
    "--app-id",
    id,
    "--windows-depot",
    w,
    "--linux-depot",
    l,
  ];
  for (const bad of ["480", "0", "-4", "1.5", " 8", "12\nX", "12a", "4294967295", "999999901", "01"]) {
    assert.throws(() => options(args(bad)));
  }
  assert.throws(() => options([]));
  assert.throws(() => options(args("999999911", "999999912", "999999912")));
  assert.throws(() => options([...args("999999911"), "--app-id", "999999914"]));
  assert.throws(() => options(["--dry-run", "--prepare-upload"]));
  assert.throws(() => options(["--dry-run", "--app-id", "999999911"]));
});
