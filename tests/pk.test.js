// Tester for doseringsplan og forventet konsentrasjon (AGNP DRC). Kjøres med: node --test tests/
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const PK = require("../pk.js");

global.window = {};
require("../data.js");
const DRUGS = global.window.TDM_DATA.drugs;
const drug = (id) => DRUGS.find((d) => d.id === id);

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} ≈ ${b}`);
const row = (id, dose, time) => ({ id, dose, time });

// Slik appen regnet før: like store doser, n inntak jevnt fordelt over døgnet.
function oldDrr(d, set, dose, perDay, hLast) {
  const tau = 24 / perDay, sum = [0, 0, 0];
  for (let k = 0; k < perDay; k++) {
    const r = PK.drcAt(d, set, hLast + k * tau);
    if (!r.v) return { why: r.why };
    for (let j = 0; j < 3; j++) sum[j] += r.v[j] * dose;
  }
  return { v: sum };
}
// Ny beregning fra plan + prøvetidspunkt
function newDrr(d, set, plan, o) {
  const last = PK.lastIntake(Object.assign({ plan }, o));
  const sMs = PK.msAt(o.sDate, o.sTime);
  return PK.drrSum(d, set, PK.streams(plan, last, sMs));
}

test("klokkeslett skrives som tall", () => {
  assert.equal(PK.parseClock("830"), "08:30");
  assert.equal(PK.parseClock("0830"), "08:30");
  assert.equal(PK.parseClock("8.30"), "08:30");
  assert.equal(PK.parseClock("20"), "20:00");
  assert.equal(PK.parseClock("2460"), null);
  assert.equal(PK.parseClock(""), null);
});

test("døgndose er summen av dosene", () => {
  assert.equal(PK.dailyDose([row(1, 25, "08:00"), row(2, 75, "20:00")]), 100);
  assert.equal(PK.dailyDose([row(1, 12.5, "08:00"), row(2, null, "")]), 12.5);
  assert.equal(PK.dailyDose([row(1, null, "")]), null);
});

test("sortering etter klokkeslett, rader uten klokkeslett sist", () => {
  const p = [row("a", 75, "2000"), row("b", 10, ""), row("c", 25, "8")];
  assert.deepEqual(PK.sortPlan(p).map((r) => r.id), ["c", "a", "b"]);
  // Stabil ved like klokkeslett
  assert.deepEqual(PK.sortPlan([row("x", 1, "08:00"), row("y", 2, "08:00")]).map((r) => r.id), ["x", "y"]);
});

test("siste inntak: dagen før / samme dag og avvikende tidspunkt", () => {
  const plan = [row(1, 25, "08:00"), row(2, 75, "20:00")];
  const a = PK.lastIntake({ plan, lastId: 2, sameDay: false, sDate: "2026-03-10" });
  assert.equal((PK.msAt("2026-03-10", "08:00") - a.at) / 36e5, 12);
  const b = PK.lastIntake({ plan, lastId: 1, sameDay: true, sDate: "2026-03-10" });
  assert.equal(b.at, PK.msAt("2026-03-10", "08:00"));
  // Uten valg: siste rad i døgnet
  assert.equal(PK.lastIntake({ plan, sDate: "2026-03-10" }).row.id, 2);
  // Faktisk inntak 21:30 i stedet for 20:00 → avvik 90 min
  const c = PK.lastIntake({ plan, lastId: 2, actual: { date: "2026-03-09", time: "21:30" } });
  assert.equal(c.devMin, 90);
  assert.equal(c.custom, true);
  // Faktisk inntak like over midnatt regnes mot planlagt 20:00 kvelden før
  const e = PK.lastIntake({ plan, lastId: 2, actual: { date: "2026-03-10", time: "00:30" } });
  assert.equal(e.devMin, 270);
});

test("regresjon: én daglig dose gir samme resultat som før", () => {
  for (const d of DRUGS.filter((x) => x.drc)) {
    for (const set of Object.values(d.drc)) {
      for (const [clock, sameDay, sTime] of [["20:00", false, "08:00"], ["08:00", false, "08:00"], ["22:00", false, "10:30"]]) {
        const plan = [row(1, 100, clock)];
        const o = { lastId: 1, sameDay, sDate: "2026-03-10", sTime };
        const hLast = (PK.msAt("2026-03-10", sTime) - PK.msAt("2026-03-09", clock)) / 36e5;
        const ref = oldDrr(d, set, 100, 1, hLast), now = newDrr(d, set, plan, o);
        if (ref.why) { assert.equal(now.why, ref.why); continue; }
        ref.v.forEach((x, j) => close(now.v[j], x));
      }
    }
  }
});

test("regresjon: flere like doser med jevne intervaller gir samme resultat som før", () => {
  const plans = {
    2: ["08:00", "20:00"],
    3: ["06:00", "14:00", "22:00"],
    4: ["02:00", "08:00", "14:00", "20:00"]
  };
  for (const d of DRUGS.filter((x) => x.drc)) {
    for (const set of Object.values(d.drc)) {
      for (const n of [2, 3, 4]) {
        const times = plans[n];
        const plan = times.map((t, k) => row(k, 50, t));
        // Siste dose = siste i døgnet, dagen før; prøve 12 t senere
        const last = times[n - 1];
        const sMs = PK.msAt("2026-03-09", last) + 12 * 36e5, sd = new Date(sMs);
        const o = { lastId: n - 1, sameDay: false, sDate: "2026-03-10", sTime: String(sd.getHours()).padStart(2, "0") + ":" + String(sd.getMinutes()).padStart(2, "0") };
        const hLast = (PK.msAt(o.sDate, o.sTime) - PK.msAt("2026-03-09", last)) / 36e5;
        const ref = oldDrr(d, set, 50, n, hLast), now = newDrr(d, set, plan, o);
        if (ref.why) { assert.equal(now.why, ref.why, d.id); continue; }
        ref.v.forEach((x, j) => close(now.v[j], x));
      }
    }
  }
});

test("ulike doser med ujevne intervaller: summen av hver dose sin strøm", () => {
  const d = drug("klozapin"), set = d.drc.tablet;
  const plan = [row("m", 100, "08:00"), row("k", 300, "22:00")];
  // Prøve 10:00, siste dose 22:00 dagen før (morgendosen holdt tilbake): Δt = 12 og 26 t
  const r = newDrr(d, set, plan, { lastId: "k", sameDay: false, sDate: "2026-03-10", sTime: "10:00" });
  const f12 = PK.drcAt(d, set, 12).v, f26 = PK.drcAt(d, set, 26).v;
  r.v.forEach((x, j) => close(x, 300 * f12[j] + 100 * f26[j]));
  // Ikke det samme som å fordele 400 mg likt (gammel forutsetning)
  const even = oldDrr(d, set, 200, 2, 12).v;
  assert.ok(Math.abs(r.v[0] - even[0]) > 1e-3);
});

test("prøve tatt dagen etter med morgendosen tatt samme dag", () => {
  const d = drug("sertralin"), set = d.drc.tablet;
  const plan = [row(1, 50, "08:00")];
  // Siste dose 08:00 samme dag, prøve 12:00 → for tidlig (4 t < tmax + 2)
  assert.equal(newDrr(d, set, plan, { lastId: 1, sameDay: true, sDate: "2026-03-10", sTime: "12:00" }).why, "early");
  // Siste dose dagen før → 28 t
  const r = newDrr(d, set, plan, { lastId: 1, sameDay: false, sDate: "2026-03-10", sTime: "12:00" });
  close(r.v[0], 50 * PK.drcAt(d, set, 28).v[0]);
});

test("avvikende faktisk inntak brukes for siste strøm, øvrige følger planen", () => {
  const d = drug("klozapin"), set = d.drc.tablet;
  const plan = [row("m", 100, "08:00"), row("k", 300, "22:00")];
  const last = PK.lastIntake({ plan, lastId: "k", actual: { date: "2026-03-09", time: "22:40" } });
  const st = PK.streams(plan, last, PK.msAt("2026-03-10", "10:00"));
  close(st.find((x) => x.id === "k").h, 11 + 20 / 60);
  close(st.find((x) => x.id === "m").h, 26);
  assert.ok(last.devMin <= PK.DEVIATION_TOL_MIN);
});

test("for lang tid siden siste dose gir ingen beregning", () => {
  const d = drug("sertralin"), set = d.drc.tablet;
  const plan = [row(1, 50, "08:00")];
  const r = newDrr(d, set, plan, { lastId: 1, actual: { date: "2026-03-07", time: "08:00" }, sDate: "2026-03-10", sTime: "08:00" });
  assert.equal(r.why, "late");
});

test("dager mellom datoer og steady state", () => {
  assert.equal(PK.daysBetween("2026-03-01", "2026-03-10"), 9);
  assert.equal(PK.daysBetween("2026-03-28", "2026-03-30"), 2); // over sommertid
  assert.equal(PK.daysBetween("", "2026-03-30"), null);
  assert.equal(PK.ssStatus(3, [4, 9]), "not");
  assert.equal(PK.ssStatus(5, [4, 9]), "maybe");
  assert.equal(PK.ssStatus(9, [4, 9]), "ok");
  assert.equal(PK.ssStatus(null, [4, 9]), null);
});
