/* =====================================================================
   TDMinfo — doseringsplan og forventet konsentrasjon (AGNP DRC)
   ---------------------------------------------------------------------
   Ren beregning uten avhengigheter: brukes av appen og av testene.

   Doseringsplan: en liste med rader { id, dose, time: "HH:MM" }. Hver rad
   er en fast daglig dose til et fast klokkeslett. Døgndosen er summen.

   AGNP DRC-faktorer (Hart et al. 2026, tabell 6) gir forventet
   konsentrasjon per mg døgndose når hele døgndosen tas én gang i døgnet,
   Δt timer før prøven, ved steady state. Med lineær kinetikk gjelder
   superposisjon: en plan med flere doser er summen av like mange
   «én gang daglig»-strømmer, én per rad, hver med sin egen dose og sin
   egen Δt (tiden fra radens siste inntak til prøven):

       C(prøve) = Σ  dose_i × DRC(Δt_i)

   Dette er nøyaktig samme formel som før når dosene er like store og
   jevnt fordelt (Δt_k = Δt_siste + k × 24/n), men tar nå også hensyn til
   ulike doser og ujevne intervaller.

   Forutsetninger (vises i appen):
     • steady state og regelmessig inntak etter planen fram til siste inntak
     • siste inntak skjedde (omtrent) på planlagt klokkeslett
     • lineær kinetikk
   ===================================================================== */
(function (root) {
  "use strict";

  var HOUR = 3600e3, DAY_MIN = 1440;
  // Største avvik (minutter) mellom faktisk og planlagt siste inntak før
  // modellen ikke lenger regnes som gyldig.
  var DEVIATION_TOL_MIN = 60;
  // DRC-tabellene dekker ett doseintervall; lenger enn dette regnes ikke.
  var MAX_H = 48;

  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function finite(x) { return typeof x === "number" && isFinite(x); }

  // «830», «0830», «8.30», «8:30», «20» → «08:30» / «20:00»
  function parseClock(str) {
    if (str == null) return null;
    var s = String(str).trim().replace(/[.,;\s]/g, ":");
    var h, m;
    if (/^\d{1,2}:\d{1,2}$/.test(s)) { var a = s.split(":"); h = +a[0]; m = +a[1]; }
    else if (/^\d{1,2}$/.test(s)) { h = +s; m = 0; }
    else if (/^\d{3,4}$/.test(s)) { h = +s.slice(0, s.length - 2); m = +s.slice(-2); }
    else return null;
    if (h > 23 || m > 59) return null;
    return pad2(h) + ":" + pad2(m);
  }
  function clockMin(c) { var p = c.split(":"); return +p[0] * 60 + +p[1]; }

  /* ---------- Datoer (lokal tid, ISO-strenger) ---------- */
  function isoDate(dt) { return dt.getFullYear() + "-" + pad2(dt.getMonth() + 1) + "-" + pad2(dt.getDate()); }
  function addDays(iso, n) { var p = iso.split("-"); var dt = new Date(+p[0], +p[1] - 1, +p[2]); dt.setDate(dt.getDate() + n); return isoDate(dt); }
  function validDate(iso) { return typeof iso === "string" && /^\d{4}-\d{2}-\d{2}$/.test(iso) && !isNaN(Date.parse(iso)); }
  // Hele kalenderdøgn fra a til b (uavhengig av sommertid)
  function daysBetween(a, b) {
    if (!validDate(a) || !validDate(b)) return null;
    var p = a.split("-"), q = b.split("-");
    return Math.round((Date.UTC(+q[0], +q[1] - 1, +q[2]) - Date.UTC(+p[0], +p[1] - 1, +p[2])) / 864e5);
  }
  function msAt(date, clock) {
    var c = parseClock(clock);
    if (!validDate(date) || !c) return null;
    var p = date.split("-"), m = clockMin(c);
    return new Date(+p[0], +p[1] - 1, +p[2], Math.floor(m / 60), m % 60).getTime();
  }

  /* ---------- Doseringsplan ---------- */
  // Rader med både dose og klokkeslett, sortert etter klokkeslett.
  function planRows(plan) {
    return (plan || []).filter(function (r) { return finite(r.dose) && r.dose > 0 && parseClock(r.time); })
      .map(function (r) { var c = parseClock(r.time); return { id: r.id, dose: r.dose, time: c, min: clockMin(c) }; })
      .sort(function (a, b) { return a.min - b.min; });
  }
  // Døgndose = summen av alle oppgitte doser.
  function dailyDose(plan) {
    var tot = 0, any = false;
    (plan || []).forEach(function (r) { if (finite(r.dose) && r.dose > 0) { tot += r.dose; any = true; } });
    return any ? tot : null;
  }
  // Kronologisk rekkefølge; rader uten gyldig klokkeslett beholder rekkefølgen og legges sist.
  function sortPlan(plan) {
    return (plan || []).map(function (r, k) { var c = parseClock(r.time); return { r: r, k: k, m: c ? clockMin(c) : Infinity }; })
      .sort(function (a, b) { return a.m - b.m || a.k - b.k; })
      .map(function (x) { return x.r; });
  }

  /**
   * Faktisk siste inntak.
   * o: { plan, lastId, sameDay, sDate, actual: { date, time } | null }
   * Uten «actual» antas siste inntak på planlagt klokkeslett for valgt rad,
   * dagen før eller samme dag som prøven.
   * Returnerer { row, at (ms), planned (ms), custom, devMin } eller null.
   */
  function lastIntake(o) {
    var rows = planRows(o.plan);
    if (!rows.length) return null;
    var row = rows.find(function (r) { return r.id === o.lastId; }) || rows[rows.length - 1];
    if (o.actual) {
      var at = msAt(o.actual.date, o.actual.time);
      if (at == null) return null;
      // Planlagt inntak for samme rad nærmest det faktiske
      var c = new Date(at), planned = new Date(c.getFullYear(), c.getMonth(), c.getDate(), Math.floor(row.min / 60), row.min % 60).getTime();
      var diff = at - planned;
      if (diff > 12 * HOUR) planned += 24 * HOUR; else if (diff < -12 * HOUR) planned -= 24 * HOUR;
      return { row: row, at: at, planned: planned, custom: true, devMin: Math.abs(at - planned) / 60e3 };
    }
    if (!validDate(o.sDate)) return null;
    var p = msAt(o.sameDay ? o.sDate : addDays(o.sDate, -1), row.time);
    return { row: row, at: p, planned: p, custom: false, devMin: 0 };
  }

  /**
   * Én «én gang daglig»-strøm per rad i planen: { dose, h } der h er timer
   * fra radens siste inntak til prøven. Siste inntak bruker faktisk tid;
   * de øvrige radene sitt siste planlagte inntak før det.
   */
  function streams(plan, last, sampleMs) {
    var rows = planRows(plan);
    return rows.map(function (r) {
      if (r.id === last.row.id) return { id: r.id, dose: r.dose, h: (sampleMs - last.at) / HOUR };
      var off = ((last.row.min - r.min) % DAY_MIN + DAY_MIN) % DAY_MIN;
      return { id: r.id, dose: r.dose, h: (sampleMs - last.planned) / HOUR + off / 60 };
    });
  }

  /* ---------- AGNP DRC ---------- */
  // DRC-faktor [middel, lav, høy] for én døgndose-strøm ved Δt = h timer.
  // Log-lineær interpolasjon mellom tabellpunktene; utenfor tabellen
  // omregning med halveringstid (markeres som ekstrapolert).
  function drcAt(d, set, h) {
    var pts = set.pts.slice().sort(function (a, b) { return a[0] - b[0]; });
    var minH = (d.tmax || 2) + 2;
    if (h < minH) return { why: "early" };
    if (h > MAX_H) return { why: "late" };
    for (var i = 0; i < pts.length; i++) if (Math.abs(pts[i][0] - h) < 0.01) return { v: pts[i].slice(1), extrap: false };
    for (i = 0; i < pts.length - 1; i++) {
      var p = pts[i], q = pts[i + 1];
      if (h > p[0] && h < q[0]) {
        var f = (h - p[0]) / (q[0] - p[0]);
        return { v: [1, 2, 3].map(function (k) { return Math.exp(Math.log(p[k]) + f * (Math.log(q[k]) - Math.log(p[k]))); }), extrap: false };
      }
    }
    var near = h < pts[0][0] ? pts[0] : pts[pts.length - 1];
    var ke = Math.LN2 / (d.t12 || 24);
    var g = Math.exp(-ke * (h - near[0]));
    return { v: [near[1] * g, near[2] * g, near[3] * g], extrap: Math.abs(h - near[0]) > 1.5 };
  }

  /**
   * Forventet konsentrasjon (i DRC-tabellens enhet) for en liste strømmer.
   * Returnerer { v: [middel, lav, høy], extrap } eller { why }.
   */
  function drrSum(d, set, list) {
    if (!list || !list.length) return { why: "missing" };
    var sum = [0, 0, 0], extrap = false;
    for (var k = 0; k < list.length; k++) {
      var r = drcAt(d, set, list[k].h);
      if (!r.v) return { why: r.why };
      extrap = extrap || r.extrap;
      for (var j = 0; j < 3; j++) sum[j] += r.v[j] * list[k].dose;
    }
    return { v: sum, extrap: extrap };
  }

  // Steady state: "not" | "maybe" | "ok" ut fra døgn siden oppstart og forventet tid [fra, til].
  function ssStatus(days, ss) {
    if (days == null || !ss) return null;
    return days < ss[0] ? "not" : days >= ss[1] ? "ok" : "maybe";
  }

  var api = {
    parseClock: parseClock, clockMin: clockMin, addDays: addDays, isoDate: isoDate, validDate: validDate, daysBetween: daysBetween, msAt: msAt,
    planRows: planRows, dailyDose: dailyDose, sortPlan: sortPlan, lastIntake: lastIntake, streams: streams,
    drcAt: drcAt, drrSum: drrSum, ssStatus: ssStatus, DEVIATION_TOL_MIN: DEVIATION_TOL_MIN, MAX_H: MAX_H
  };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TDM_PK = api;
})(typeof window !== "undefined" ? window : this);
