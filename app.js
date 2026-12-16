/* =====================================================================
   TDMinfo — applogikk
   Ingen data lagres eller sendes. Alt beregnes i nettleseren.
   Innstillinger (språk, tema, enhet, AGNP-valg) huskes lokalt.
   ===================================================================== */
(function () {
  "use strict";

  var DATA = window.TDM_DATA;
  var DRUGS = DATA.drugs;
  var JONES = window.TDM_JONES;
  var PK = window.TDM_PK;
  var HOUR = 3600e3, DAY = 86400e3;

  /* ------------------------------------------------------------------
     1. TEKSTER (norsk / engelsk)
     ------------------------------------------------------------------ */
  var T = {
    nb: {
      heroTitle: "Tolkning av serumkonsentrasjon",
      heroText: "Se hvordan en målt konsentrasjon av psykofarmaka ligger i forhold til referanseområde, forventet område for dosen og toksiske grenser, med feilmargin.",
      disclaimer: "Hjelpemiddel for helsepersonell. Erstatter ikke klinisk vurdering eller laboratoriets svarkommentar. Ikke skriv inn opplysninger som kan identifisere pasienten.",
      drug: "Legemiddel", drugPh: "Skriv eller velg legemiddel …", noMatch: "Ingen treff",
      groups: { ad: "Antidepressiva", ap: "Antipsykotika", ms: "Stemningsstabiliserende" },
      sampleNew: "Prøve", sampleNewTag: "Ny", samplePrev: "Forrige prøve", samplePrevTag: "Tidligere",
      form: "Legemiddelform", tablet: "Tabletter / kapsler", depot: "Depotinjeksjon",
      formulation: "Formulering",
      cDur: "Behandlingsvarighet", cDosing: "Dosering", cSample: "Prøve", cPrev: "Tidligere prøve",
      startLbl: "Dato for oppstart eller siste doseendring",
      ssDays: "{d} døgn før prøvetaking", ssExp: "steady state ventes etter {s} døgn",
      planH: "Doseringsplan", doseLbl: "Dose", clockLbl: "Klokkeslett", addDose: "Legg til dose", removeDose: "Fjern dose", dailyDose: "Døgndose",
      railDose: "Dose", railSample: "Prøvetaking", planFirst: "Fyll inn dose og klokkeslett i planen først.", planEmpty: "Ingen doser fylt inn",
      lastH: "Siste dose tatt", lastDayLbl: "Dag for siste dose", dayBefore: "Dagen før prøvetakingen", sameDayL: "Samme dag som prøvetakingen",
      otherTime: "Tatt på et annet tidspunkt?", usePlan: "Bruk planlagt tidspunkt", actualLbl: "Faktisk siste inntak", actualHint: "Endrer ikke doseringsplanen.",
      depotProduct: "Depotpreparat", depotOther: "Annet depotpreparat", depotDose: "Dose per injeksjon", interval: "Intervall mellom injeksjoner", days: "dager",
      stdInterval: "Vanlig intervall er {n} dager.", lastInj: "Siste injeksjon", otherDose: "Annen dose", sugg: "Vanlige doser", injDate: "Dato for siste injeksjon",
      sampleTimeH: "Prøvetakingstidspunkt", dateLbl: "Dato", concH: "Serumkonsentrasjon", loqHint: "Under kvantifiseringsgrensen skrives som f.eks. <5.",
      measured: "Målt konsentrasjon", optional: "valgfritt", recent: "Nylig brukt:",
      thOk: "{h} t fra siste dose til prøvetaking – passer ({w})", thBad: "{h} t fra siste dose til prøvetaking – utenfor anbefalt tidspunkt ({w})",
      thDepot: "{d} døgn fra siste injeksjon til prøvetaking", thDepotOk: "{d} døgn fra siste injeksjon – bunnverdi før neste injeksjon", thDepotBad: "{d} døgn fra siste injeksjon – ikke bunnverdi",
      compare: "Sammenlign med tidligere prøve", removePrev: "Fjern", editPlan: "Endre", donePlan: "Ferdig",
      show: "Vis resultat", edit: "Endre opplysninger", reset: "Nullstill",
      units: "Enhet",
      req: "Fyll inn feltene som er markert.",
      err: { plan: "Fyll inn dose og klokkeslett.", order: "Prøven må være tatt etter siste dose.", startDate: "Datoen er etter prøvetakingen.", startReq: "Oppgi dato for oppstart eller siste doseendring.", ssMode: "Velg ett av alternativene.", injOrder: "Injeksjonen må være gitt før prøven ble tatt." },
      tiles: {
        time: "Prøvetidspunkt", ref: "Referanseområde", dose: "Dose", tox: "Toksisitet", ss: "Steady state", mpr: "Metabolitt/morstoff", cmp: "Endring fra forrige prøve"
      },
      sumAll: "I tråd med forventet", sumSome: "{n} punkt bør vurderes", sumSomeP: "{n} punkter bør vurderes", sumTox: "Toksisk område – se toksisitet",
      assessNew: "Vurdering", assessPrev: "Vurdering – forrige prøve", tapHint: "Trykk på en boks for detaljer.",
      st: {
        timeOk: "Passer ({h})", timeAgnp: "Passer ikke med AGNP ({h})", timeBad: "Utenfor anbefalt tidspunkt ({h})",
        refIn: "Innenfor {r}", refAbove: "Over {r}", refBelow: "Under {r}", refNear: "Nær grensen ({r})",
        toxLimit: "Grense overskredet", toxRinge: "Over ringegrensen", toxTox: "I toksisk område", toxNone: "Ingen OUS-grense angitt",
        doseOk: "Vanlig for dosen", doseAbove: "Høyere enn vanlig for dosen", doseBelow: "Lavere enn vanlig for dosen", doseNa: "Ikke tilgjengelig", doseAgnp: "Avvik fra AGNP-forventning",
        ssOk: "Trolig nådd", ssMaybe: "Muligens ikke nådd", ssNot: "Trolig ikke nådd", ssNa: "Ukjent", limited: "Kan ikke vurderes direkte", trrIn: "AGNP: innenfor {r}", trrAbove: "AGNP: over {r}", trrBelow: "AGNP: under {r}", toxNoHit: "Ingen grense overskredet", mprLimited: "Forhold {v} – kan ikke vurderes direkte",
        mprOk: "Normalt forhold ({v})", mprOut: "Utenfor normalt ({v})", mprNa: "Ikke vurdert",
        cmpOk: "{p} · i tråd med dosen", cmpWarn: "{p} · bør vurderes", cmpNa: "Kan ikke vurderes", cmpWithin: "{p} · kan skyldes målevariasjon", cmpLarger: "{p} · større enn målevariasjon"
      },
      reviewTitle: "Under faglig gjennomgang", reviewLbl: "Under gjennomgang",
      inDose: "Vanlig nivå for dosen {dose}: 10.–90. persentil {r}, median {m}{n}.",
      belowDose: "Lavere enn 90 % av målingene ved dosen {dose} (10.–90. persentil {r}, median {m}{n}). Mulige årsaker: ufullstendig etterlevelse, rask omsetning eller tidspunkt.",
      aboveDose: "Høyere enn 90 % av målingene ved dosen {dose} (10.–90. persentil {r}, median {m}{n}). Mulige årsaker: langsom omsetning (genetikk, hemmere), nedsatt nyre-/leverfunksjon eller tidspunkt.",
      doseOf: "Gjelder {x}.", doseInterp: "interpolert mellom {a} og {b}", doseN: ", n = {n}",
      doseNaRange: "Forventet område for dosen (OUS-data) finnes bare for døgndoser {a}–{b}.",
      doseNaDepot: "Forventet område for dosen (OUS-data) gjelder tablettbehandling og vises ikke for depot.",
      doseTipBody: "10.–90. persentil av målte konsentrasjoner ved denne døgndosen i rutine-TDM (OUS OneNote; {src}). Strek = median.",
      cmpDoseOus: "Forventet område for dosene (OUS-data): ny dose {a}, forrige dose {b}.",
      sDoseTab: "Konsentrasjoner ved ulike doser", sDoseTabV: "Tabell for døgndoser {a}–{b} mg ({src})",
      timeline: "Konsentrasjon", interpretation: "Vurdering", comparison: "Sammenlikning av prøvene", sources: "Verdier og kilder for",
      legNew: "Ny prøve", legPrev: "Forrige prøve", rowExpected: "Forventet konsentrasjon ved {dose}", lgRef: "Referanseområde", lgTrr: "Terapeutisk område", helpAbout: "Forklaring: {x}",
      sd: { colSs: "Steady state", colRef: "Referanseområde", colTrr: "Terapeutisk område", colTox: "Toksisitet", tox: { under: "Under varslingsgrensen", over: "Over varslingsgrensen", tox: "Kan være toksisk" }, ss: { stable: "Oppnådd", ok: "Trolig oppnådd", maybe: "Muligens ikke oppnådd", not: "Ikke oppnådd", unknown: "Ukjent" },
        inside: "Innenfor", over: "Over", under: "Under", na: "Kan ikke vurderes", noVal: "Ikke målt", why: { time: "prøvetidspunktet passer ikke", ss: "steady state er ikke sikkert nådd" },
        ref: "Referanseområde", trr: "Terapeutisk område", ringe: "Varslingsgrense", fatal: "Alvorlig/dødelig forgiftning" },
      bn: { ringeT: "Over varslingsgrensen", ringeD: "Målt konsentrasjon er {v}, over varslingsgrensen på {l} (OUS). Vurder pasientens kliniske tilstand.",
        fatalT: "Pasienten kan være i fare", fatalD: "Målt konsentrasjon er {v}. Alvorlig eller dødelig forgiftning er rapportert fra ca. {l}. Vurder pasienten straks.",
        agnpT: "Over AGNP varslingsgrense", agnpD: "Målt konsentrasjon er {v}, over varslingsgrensen på {l} (AGNP)." },
      dtTitle: "Detaljert visning", dtSub: "Alle områder, grenser og forventet konsentrasjon ved dosen", expHd: "Forventet konsentrasjon ({src})",
      // Tolkningsgrunnlag
      bTitle: "Begrenset vurderingsgrunnlag",
      bAdvice: "Resultatet bør derfor ikke brukes som grunnlag for dosejustering ved direkte sammenligning med disse områdene.",
      bBack: "Tilbake til opplysningene", bShow: "Jeg forstår – vis likevel",
      bWho: { one: "Prøven", n0: "Den nye prøven", n1: "Forrige prøve", both: "Prøvene" }, bWhoL: { n0: "den nye prøven", n1: "forrige prøve" },
      bIs: { sg: "Den er", pl: "De er", n0: "Den nye prøven er" }, bPair: "{a} og forrige prøve {b}", bVerb: { sg: "", pl: "" },
      bAreaT: { ref: "referanseområdet", trr: "terapeutisk område" }, bAreaD: { ref: "referanseområdet", trr: "det terapeutiske området" }, bOr: " eller ",
      bCant: "{s} kan ikke vurderes mot {a}", bFor: "{t} for {s}",
      bTimeD: "{p} tatt {h} etter siste dose, mens {a} gjelder prøver tatt {w} etter siste dose.",
      bDepotD: "{p} tatt {h} etter siste injeksjon, mens {a} gjelder prøver tatt rett før neste injeksjon.",
      bSsD: "{a} gjelder prøver tatt på steady state.",
      bBanner: "Skraverte områder kan ikke sammenlignes direkte med prøven.",
      bSsNot: "Steady state er trolig ikke nådd", bSsMaybe: "Steady state er muligens ikke nådd", bSsUnknown: "Det er ukjent om steady state er nådd",
      wTime: "prøven er tatt {h} t etter dose (anbefalt {w})", wDepot: "prøven er tatt {d} døgn etter injeksjon og ikke som bunnverdi",
      wSsNot: "steady state trolig ikke er nådd", wSsMaybe: "steady state muligens ikke er nådd", wSsUnknown: "det er ukjent om steady state er nådd", wAnd: " og ",
      refLimited: "Kan ikke vurderes direkte mot OUS referanseområde ({r}) fordi {why}.",
      trrLimited: "Kan ikke vurderes direkte mot AGNP terapeutisk område ({r}) fordi {why}.",
      doseLimited: "Kan ikke vurderes direkte mot forventet område for dosen (OUS-data, {r}) fordi {why}.",
      drrLimited: "AGNP forventet område for dosen ({r}) forutsetter steady state og regelmessig inntak, og kan ikke brukes direkte fordi {why}.",
      mprLimited: "Forhold {m}/{p}: {v}. Tolkes ikke fordi {why}.",
      cmpPkNa: "Endringen tolkes ikke farmakokinetisk fordi tolkningsgrunnlaget er begrenset. {why}.",
      toxCaveat: "Grensene alene utelukker ikke toksisitet. Vurder også kliniske tegn.",
      rowLimited: "Ikke direkte sammenlignbar", rowLimitedOne: "Ikke direkte sammenlignbar for {s}",
      ssH: "Steady state", ssQ: "Har pasienten fått samme dosering lenge nok til å nå steady state?",
      ssExpD: "Forventet tid til steady state for {x}: {s} døgn.", ssExpNone: "Forventet tid til steady state er ikke kjent for dette legemidlet.",
      ssStableL: "Stabil dosering over tilstrekkelig tid", ssRecentL: "Nylig oppstart eller doseendring", ssUnknownL: "Ukjent",
      ssStableD: "Samme dosering i minst {n} døgn før prøven", ssStableDNoExp: "Samme dosering lenge nok til å nå steady state", ssRecentD: "Oppgi dato, så vurderes det om steady state er nådd", ssUnknownD: "Prøven kan da ikke sammenlignes direkte med områdene",
      ssStable: "Oppgitt stabil dosering over tilstrekkelig tid (forventet tid til steady state: {s} døgn).", ssStableNoExp: "Oppgitt stabil dosering over tilstrekkelig tid.",
      ssUnknown: "Det er ukjent om steady state er nådd (forventet tid til steady state: {s} døgn).", ssUnknownNoExp: "Det er ukjent om steady state er nådd.",
      ssLiveNot: "trolig ikke nådd", ssLiveMaybe: "muligens ikke nådd", ssLiveOk: "trolig nådd",
      sumLimited: "Begrenset tolkningsgrunnlag",
      rowRef: "OUS referanseområde", rowTrr: "AGNP terapeutisk område", rowDose: "OUS forventet område for dosen", rowDrr: "AGNP forventet område for dosen",
      rowNa: "Kan ikke vises for denne prøven",
      chartOf: "{x} alene", notMeasured: "Ikke målt", loqShort: "Under kvantifiseringsgrensen",
      cvRange: "Analytisk variasjon ±{cv} %: {lo}–{hi}", cvNa: "Analytisk variasjon er ikke tilgjengelig",
      lim: { ringe: "Varslingsgrense (OUS)", tox: "Toksisk område (OUS)", ringetox: "Varslingsgrense (OUS)", fatal: "Alvorlig/dødelig forgiftning rapportert", alert: "Varslingsgrense (AGNP)" },
      limNote: { ringe: "OUS ringegrense.", tox: "Nedre grense for OUS toksisk område.", ringetox: "OUS ringegrense, som også er nedre grense for toksisk område.", fatal: "Komatøse eller dødelige forgiftninger er beskrevet fra omtrent dette nivået (OUS).", alert: "Laboratoriets varslingsnivå etter AGNP." },
      measuredLbl: "Målt", margin: "Feilmargin", hoursAfter: "t etter siste dose", daysAfterInj: "døgn etter siste injeksjon",
      inRef: "Innenfor OUS referanseområde ({r}).",
      belowRef: "Under OUS referanseområde ({r}).",
      aboveRef: "Over OUS referanseområde ({r}).",
      nearEdge: "Verdien ligger så nær grensen at feilmarginen ({lo}–{hi}) går over den.",
      overRinge: "Over OUS ringegrense ({v}). Laboratoriet varsler normalt rekvirent ved slike verdier.",
      overTox: "I OUS toksisk område (fra {v}).",
      fatal: "Komatøse/fatale forgiftninger er beskrevet fra ca. {v}.",
      inTrr: "Innenfor AGNP terapeutisk referanseområde ({r}).",
      belowTrr: "Under AGNP terapeutisk referanseområde ({r}).",
      aboveTrr: "Over AGNP terapeutisk referanseområde ({r}).",
      overAlert: "Over AGNP varslingsgrense ({v}).",
      trrOf: "AGNP-området gjelder {x} alene ({v}).",
      inDrr: "I tråd med forventet konsentrasjon for dosen (AGNP: {r}).",
      belowDrr: "Lavere enn forventet for dosen (AGNP: {r}). Mulige årsaker: ufullstendig etterlevelse, rask omsetning (f.eks. enzyminduksjon, røyking) eller tidspunkt.",
      aboveDrr: "Høyere enn forventet for dosen (AGNP: {r}). Mulige årsaker: langsom omsetning (genetikk, hemmere), nedsatt nyre-/leverfunksjon eller tidspunkt.",
      drrNa: "AGNP forventet område kan ikke beregnes: {why}",
      drrWhyDepot: "ikke tilgjengelig for depotinjeksjoner.",
      drrWhyEarly: "prøven er tatt for kort tid etter dose.",
      drrWhyLate: "for lang tid siden siste dose.",
      drrWhyMissing: "doseringsplan eller tidspunkt mangler.",
      drrWhyDeviation: "siste inntak avviker {m} min fra planlagt tidspunkt. Beregningen forutsetter regelmessig inntak etter doseringsplanen (høyst {tol} min avvik).",
      drrWhySs: "steady state er trolig ikke nådd, og beregningen forutsetter steady state.",
      drrNote: "Forventet område (AGNP) er middel ± 1 SD hos «normale» pasienter (18–65 år, ikke-røykere, uten interaksjoner) ved steady state og regelmessig inntak etter doseringsplanen ({plan}; døgndose {d}). Bidraget fra hver dose er regnet ut fra tiden fra dosen ble tatt til prøven og lagt sammen; siste dose ble tatt {h} t før prøven.",
      drrDev: "Siste inntak var {m} min fra planlagt tidspunkt; faktisk tidspunkt er brukt.",
      drrExtrap: "Beregnet ved omregning fra AGNPs tabellverdier med halveringstid – tolkes med forsiktighet.",
      timingOk: "Prøvetidspunktet ({h} t etter dose) passer med OUS referanseområde ({w}).",
      timingEarly: "Prøven er tatt {h} t etter siste dose. OUS referanseområde gjelder prøver tatt {w} etter dose (rett før neste dose). Konsentrasjonen er trolig høyere enn bunnverdien, og resultatet kan ikke sammenlignes direkte med referanseområdet.",
      timingLate: "Prøven er tatt {h} t etter siste dose. OUS referanseområde gjelder prøver tatt {w} etter dose. Konsentrasjonen er trolig lavere enn ved regelmessig dosering, og resultatet kan ikke sammenlignes direkte med referanseområdet.",
      agnpTimingBad: "Prøvetidspunktet ({h} t) passer ikke med AGNP sitt terapeutiske referanseområde, som gjelder prøver tatt {w} etter siste dose. AGNP-området kan derfor ikke brukes direkte for denne prøven.",
      agnpTimingOk: "Prøvetidspunktet passer også med AGNP terapeutisk referanseområde ({w}).",
      depotOk: "Prøven er tatt {d} døgn etter injeksjon (intervall {i} døgn), dvs. som bunnverdi før neste injeksjon.",
      depotEarly: "Prøven er tatt {d} døgn etter injeksjon (intervall {i} døgn). Ved depot skal prøven tas rett før neste injeksjon. Konsentrasjonen er trolig høyere enn bunnverdien, og resultatet kan ikke sammenlignes direkte med referanseområdene.",
      depotLate: "Prøven er tatt {d} døgn etter injeksjon, mer enn en uke etter planlagt neste injeksjon (intervall {i} døgn). Konsentrasjonen kan være lavere enn ved regelmessige injeksjoner.",
      depotRefNote: "OUS referanseområde er i hovedsak basert på tablettbehandling.",
      ssNot: "Steady state er trolig ikke nådd: {d} fra oppstart/doseendring til prøvetaking (forventet tid til steady state: {s} døgn).",
      ssMaybe: "Steady state er muligens ikke helt nådd: {d} fra oppstart/doseendring til prøvetaking (forventet tid til steady state: {s} døgn).",
      ssOk: "Steady state er trolig nådd ({d} fra oppstart/doseendring til prøvetaking; forventet {s} døgn).",
      ssDepotGeneric: "Ved depotinjeksjoner nås steady state først etter flere måneder (ca. 4–5 halveringstider).",
      doseOutside: "Dosen ({d}) ligger utenfor doseintervallet OUS referanseområde er basert på ({r}).",
      doseSpcOutside: "Dosen ({d}) ligger utenfor vanlig dosering ({r}).",
      mpr: "Forhold {m}/{p}: {v} (AGNP normalt {r}).",
      mprOut: "Forholdet {m}/{p} er {v}, utenfor det AGNP angir som normalt ({r}). Kan tyde på avvikende omsetning (f.eks. genetikk eller interaksjoner) eller ufullstendig etterlevelse.",
      noCv: "Feilmargin er ikke tilgjengelig for denne analysen.",
      cvNote: "Feilmarginen er ± analytisk CV ({cv} %) basert på laboratoriets kontroller.",
      cmpDays: "Tid mellom prøvene", cmpAbs: "Endring", cmpPct: "Endring i prosent", cmpCd: "Endring i konsentrasjon/dose",
      cmpExpected: "Forventet ved ny dose (lineær kinetikk)",
      belowLoq: "Resultatet er oppgitt som under kvantifiseringsgrensen og vises ved grensen.",
      mv: {
        larger: "Forskjellen er større enn forventet målevariasjon.",
        within: "Forskjellen kan skyldes målevariasjon.",
        na: "Målevariasjonen kan ikke vurderes.",
        info: "Vis beregning og forbehold",
        calc: "Ny prøve {a} (analytisk CV {cva} %), forrige prøve {b} (analytisk CV {cvb} %). Forskjell {d}. Kritisk differanse {cd}.",
        method: "Kritisk differanse = 1,96 × √(SD₁² + SD₂²), der SD = CV × konsentrasjon beregnes for hver prøve (Jones-metoden). Forskjellen regnes som større enn målevariasjonen bare når den overstiger den kritiske differansen (tosidig, 5 % signifikansnivå).",
        sum: "For summen er CV beregnet ut fra hver enkelt komponent.",
        only: "Gjelder bare analytisk variasjon, altså laboratoriets målevariasjon. Biologisk variasjon, prøvetidspunkt, dose, etterlevelse og interaksjoner er ikke tatt med.",
        cvSrc: "CV-verdiene er laboratoriets øvre grenser for kontrollene ({low} % under medium kontrollnivå, ellers {high} %). Reell variasjon er trolig mindre, så vurderingen er forsiktig.",
        reasons: {
          missing: "Konsentrasjon mangler for en av prøvene.",
          invalid: "En av konsentrasjonene er ugyldig.",
          belowLoq: "Minst én prøve er under kvantifiseringsgrensen.",
          zero: "Minst én prøve har konsentrasjon 0 (ikke påvist).",
          noCv: "Det finnes ikke dokumentert analytisk presisjon (CV) for denne analysen.",
          analyte: "Prøvene gjelder ikke samme analytt.",
          unit: "Prøvene har ulik enhet."
        }
      },
      cmpCdNote: "AGNP: variasjon i konsentrasjon/dose over 20 % hos samme pasient kan tyde på endret etterlevelse eller endret farmakokinetikk (f.eks. interaksjoner).",
      cmpDiffDrr: "Forventet område for dosene (AGNP): ny dose {a}, forrige dose {b}.",
      cmpDosesOus: "Doser: ny {a}, forrige {b}.",
      dayUnit: "døgn",
      srcOus: "OUS", srcAgnp: "AGNP 2026",
      sRef: "Referanseområde", sWin: "Prøvetaking (timer etter dose)", sDose: "Doseintervall referanseområdet bygger på", sDoseSpc: "Vanlig dosering (preparatomtale)",
      sRinge: "Ringegrense", sTox: "Toksisk område fra", sFatal: "Komatøs/fatal fra ca.", sCv: "Analytisk CV",
      sTrr: "Terapeutisk referanseområde", sTime: "Tid fra siste dose til prøve", sSs: "Tid til steady state", sAlert: "Varslingsgrense (laboratory alert level)",
      sLevel: "Anbefalingsnivå for TDM", sBasis: "Grunnlag", sMpr: "Normalt forhold metabolitt/morstoff", sDrc: "Doserelatert område (DRC)",
      levels: { 1: "1 – sterkt anbefalt", 2: "2 – anbefalt", 3: "3 – nyttig", 4: "4 – potensielt nyttig" },
      basis: { meta: "Meta-analyse/systematisk oversikt", conc: "Studier av konsentrasjon og effekt", pk: "Farmakokinetisk forventet område", tdm: "TDM-data/responderdata", pet: "PET/reseptorokkupans" },
      revised: "revidert/ny i 2026",
      drcAvail: "Tilgjengelig", drcNa: "Ikke beregnet",
      sum: "sum", ofLbl: "gjelder",
      footer: "TDMinfo er et hjelpemiddel og erstatter ikke klinisk vurdering eller laboratoriets svarkommentar. Kilder: OUS (interne referanser og Referanseområdeprosjektet 2005–2008) og AGNP-konsensusretningslinjene 2026 (Hart XM et al., Pharmacopsychiatry 2026;59:166–295). Ingen opplysninger lagres eller sendes – alt beregnes i nettleseren. Data oppdatert {d}.",
      themeAuto: "Tema: følger enheten", themeLight: "Tema: lyst", themeDark: "Tema: mørkt",
      tipRingeT: "OUS ringegrense", tipToxT: "OUS toksisk område",
      tipRefBody: "Basert på Referanseområdeprosjektet (10.–90. persentil ved vanlige doser).",
      tipLevel: "Anbefalingsnivå for TDM", tipBasis: "Grunnlag",
      noTrr: "AGNP angir ikke terapeutisk område for dette legemidlet.",
      litDose: "Lithionit 42 mg = 6 mmol Li⁺",
      cvShort: "CV"
    },
    en: {
      heroTitle: "Interpreting serum concentrations",
      heroText: "See how a measured concentration of a psychotropic drug relates to the reference range, the expected range for the dose and toxic limits, including the margin of error.",
      disclaimer: "A tool for health professionals. It does not replace clinical judgement or the laboratory's interpretive comment. Do not enter information that could identify the patient.",
      drug: "Drug", drugPh: "Type or choose a drug …", noMatch: "No matches",
      groups: { ad: "Antidepressants", ap: "Antipsychotics", ms: "Mood stabilisers" },
      sampleNew: "Sample", sampleNewTag: "New", samplePrev: "Previous sample", samplePrevTag: "Earlier",
      form: "Formulation type", tablet: "Tablets / capsules", depot: "Depot injection",
      formulation: "Formulation",
      cDur: "Treatment duration", cDosing: "Dosing", cSample: "Sample", cPrev: "Previous sample",
      startLbl: "Date of start or last dose change",
      ssDays: "{d} days before sampling", ssExp: "steady state expected after {s} days",
      planH: "Dosing schedule", doseLbl: "Dose", clockLbl: "Time", addDose: "Add dose", removeDose: "Remove dose", dailyDose: "Daily dose",
      railDose: "Dose", railSample: "Sampling", planFirst: "Enter dose and time in the schedule first.", planEmpty: "No doses entered",
      lastH: "Last dose taken", lastDayLbl: "Day of last dose", dayBefore: "Day before sampling", sameDayL: "Same day as sampling",
      otherTime: "Taken at a different time?", usePlan: "Use scheduled time", actualLbl: "Actual last intake", actualHint: "Does not change the dosing schedule.",
      depotProduct: "Depot product", depotOther: "Other depot product", depotDose: "Dose per injection", interval: "Injection interval", days: "days",
      stdInterval: "The usual interval is {n} days.", lastInj: "Last injection", otherDose: "Other dose", sugg: "Common doses", injDate: "Date of last injection",
      sampleTimeH: "Sampling time", dateLbl: "Date", concH: "Serum concentration", loqHint: "Enter values below the limit of quantification as e.g. <5.",
      measured: "Measured concentration", optional: "optional", recent: "Recently used:",
      thOk: "{h} h from last dose to sampling – suitable ({w})", thBad: "{h} h from last dose to sampling – outside recommended time ({w})",
      thDepot: "{d} days from last injection to sampling", thDepotOk: "{d} days from last injection – trough before next injection", thDepotBad: "{d} days from last injection – not a trough",
      compare: "Compare with a previous sample", removePrev: "Remove", editPlan: "Edit", donePlan: "Done",
      show: "Show result", edit: "Edit details", reset: "Reset",
      units: "Unit",
      req: "Please fill in the highlighted fields.",
      err: { plan: "Enter dose and time.", order: "The sample must be taken after the last dose.", startDate: "The date is after the sampling.", startReq: "Enter the date of start or last dose change.", ssMode: "Choose one of the options.", injOrder: "The injection must be given before the sample was taken." },
      tiles: {
        time: "Sampling time", ref: "Reference range", dose: "Dose", tox: "Toxicity", ss: "Steady state", mpr: "Metabolite/parent", cmp: "Change from previous sample"
      },
      sumAll: "Consistent with expectations", sumSome: "{n} point should be reviewed", sumSomeP: "{n} points should be reviewed", sumTox: "Toxic range – see toxicity",
      assessNew: "Assessment", assessPrev: "Assessment – previous sample", tapHint: "Tap a box for details.",
      st: {
        timeOk: "Suitable ({h})", timeAgnp: "Does not match AGNP ({h})", timeBad: "Outside recommended time ({h})",
        refIn: "Within {r}", refAbove: "Above {r}", refBelow: "Below {r}", refNear: "Close to the limit ({r})",
        toxLimit: "Limit exceeded", toxRinge: "Above the alert limit", toxTox: "In the toxic range", toxNone: "No OUS limit given",
        doseOk: "Typical for the dose", doseAbove: "Higher than typical for the dose", doseBelow: "Lower than typical for the dose", doseNa: "Not available", doseAgnp: "Deviates from AGNP expectation",
        ssOk: "Probably reached", ssMaybe: "Possibly not reached", ssNot: "Probably not reached", ssNa: "Unknown", limited: "Cannot be assessed directly", trrIn: "AGNP: within {r}", trrAbove: "AGNP: above {r}", trrBelow: "AGNP: below {r}", toxNoHit: "No limit exceeded", mprLimited: "Ratio {v} – cannot be assessed directly",
        mprOk: "Normal ratio ({v})", mprOut: "Outside normal ({v})", mprNa: "Not assessed",
        cmpOk: "{p} · consistent with the dose", cmpWarn: "{p} · should be reviewed", cmpNa: "Cannot be assessed", cmpWithin: "{p} · may be measurement variation", cmpLarger: "{p} · larger than measurement variation"
      },
      reviewTitle: "Under professional review", reviewLbl: "Under review",
      inDose: "Typical level for the dose {dose}: 10th–90th percentile {r}, median {m}{n}.",
      belowDose: "Lower than 90% of measurements at the dose {dose} (10th–90th percentile {r}, median {m}{n}). Possible causes: partial adherence, fast metabolism or timing.",
      aboveDose: "Higher than 90% of measurements at the dose {dose} (10th–90th percentile {r}, median {m}{n}). Possible causes: slow metabolism (genetics, inhibitors), impaired renal/hepatic function or timing.",
      doseOf: "Applies to {x}.", doseInterp: "interpolated between {a} and {b}", doseN: ", n = {n}",
      doseNaRange: "The expected range for the dose (OUS data) is only available for daily doses {a}–{b}.",
      doseNaDepot: "The expected range for the dose (OUS data) applies to oral treatment and is not shown for depot.",
      doseTipBody: "10th–90th percentile of measured concentrations at this daily dose in routine TDM (OUS OneNote; {src}). Line = median.",
      cmpDoseOus: "Expected ranges for the doses (OUS data): new dose {a}, previous dose {b}.",
      sDoseTab: "Concentrations at different doses", sDoseTabV: "Table for daily doses {a}–{b} mg ({src})",
      timeline: "Concentration", interpretation: "Assessment", comparison: "Comparison of samples", sources: "Values and sources for",

      legNew: "New sample", legPrev: "Previous sample", rowExpected: "Expected concentration at {dose}", lgRef: "Reference range", lgTrr: "Therapeutic range", helpAbout: "Explanation: {x}",
      sd: { colSs: "Steady state", colRef: "Reference range", colTrr: "Therapeutic range", colTox: "Toxicity", tox: { under: "Below the alert limit", over: "Above the alert limit", tox: "May be toxic" }, ss: { stable: "Reached", ok: "Probably reached", maybe: "Possibly not reached", not: "Not reached", unknown: "Unknown" },
        inside: "Within", over: "Above", under: "Below", na: "Cannot be assessed", noVal: "Not measured", why: { time: "sampling time does not fit", ss: "steady state not certainly reached" },
        ref: "Reference range", trr: "Therapeutic range", ringe: "Alert limit", fatal: "Severe/fatal poisoning" },
      bn: { ringeT: "Above the alert limit", ringeD: "Measured concentration is {v}, above the alert limit of {l} (OUS). Assess the patient's clinical condition.",
        fatalT: "The patient may be in danger", fatalD: "Measured concentration is {v}. Severe or fatal poisoning has been reported from approx. {l}. Assess the patient immediately.",
        agnpT: "Above the AGNP alert level", agnpD: "Measured concentration is {v}, above the alert level of {l} (AGNP)." },
      dtTitle: "Detailed view", dtSub: "All ranges, limits and expected concentration for the dose", expHd: "Expected concentration ({src})",
      bTitle: "Limited basis for assessment",
      bAdvice: "The result should therefore not be used as a basis for dose adjustment by direct comparison with these ranges.",
      bBack: "Back to the details", bShow: "I understand – show anyway",
      bWho: { one: "The sample", n0: "The new sample", n1: "The previous sample", both: "The samples" }, bWhoL: { n0: "the new sample", n1: "the previous sample" },
      bIs: { sg: "It was", pl: "They were", n0: "The new sample was" }, bPair: "{a} and the previous sample {b}", bVerb: { sg: "applies", pl: "apply" },
      bAreaT: { ref: "the reference range", trr: "the therapeutic range" }, bAreaD: { ref: "the reference range", trr: "the therapeutic range" }, bOr: " or ",
      bCant: "{s} cannot be assessed against {a}", bFor: "{t} for {s}",
      bTimeD: "{p} taken {h} after the last dose, while {a} {v} to samples taken {w} after the last dose.",
      bDepotD: "{p} taken {h} after the last injection, while {a} {v} to samples taken just before the next injection.",
      bSsD: "{a} {v} to samples taken at steady state.",
      bBanner: "Hatched ranges cannot be compared directly with the sample.",
      bSsNot: "Steady state has probably not been reached", bSsMaybe: "Steady state may not have been reached", bSsUnknown: "It is unknown whether steady state has been reached",
      wTime: "the sample was taken {h} h after the dose (recommended {w})", wDepot: "the sample was taken {d} days after the injection and is not a trough level",
      wSsNot: "steady state has probably not been reached", wSsMaybe: "steady state may not have been reached", wSsUnknown: "it is unknown whether steady state has been reached", wAnd: " and ",
      refLimited: "Cannot be assessed directly against the OUS reference range ({r}) because {why}.",
      trrLimited: "Cannot be assessed directly against the AGNP therapeutic range ({r}) because {why}.",
      doseLimited: "Cannot be assessed directly against the expected range for the dose (OUS data, {r}) because {why}.",
      drrLimited: "The AGNP expected range for the dose ({r}) assumes steady state and regular intake, and cannot be used directly because {why}.",
      mprLimited: "Ratio {m}/{p}: {v}. Not interpreted because {why}.",
      cmpPkNa: "The change is not interpreted pharmacokinetically because the basis for interpretation is limited. {why}.",
      toxCaveat: "The limits alone do not rule out toxicity. Also consider clinical signs.",
      rowLimited: "Not directly comparable", rowLimitedOne: "Not directly comparable for the {s}",
      ssH: "Steady state", ssQ: "Has the patient been on the same dosing long enough to reach steady state?",
      ssExpD: "Expected time to steady state for {x}: {s} days.", ssExpNone: "The expected time to steady state is not known for this drug.",
      ssStableL: "Stable dosing for a sufficient time", ssRecentL: "Recent start or dose change", ssUnknownL: "Unknown",
      ssStableD: "Same dosing for at least {n} days before the sample", ssStableDNoExp: "Same dosing long enough to reach steady state", ssRecentD: "Enter the date to assess whether steady state was reached", ssUnknownD: "The sample then cannot be compared directly with the ranges",
      ssStable: "Stable dosing for a sufficient time was reported (expected time to steady state: {s} days).", ssStableNoExp: "Stable dosing for a sufficient time was reported.",
      ssUnknown: "It is unknown whether steady state has been reached (expected time to steady state: {s} days).", ssUnknownNoExp: "It is unknown whether steady state has been reached.",
      ssLiveNot: "probably not reached", ssLiveMaybe: "possibly not reached", ssLiveOk: "probably reached",
      sumLimited: "Limited basis for interpretation",
      rowRef: "OUS reference range", rowTrr: "AGNP therapeutic range", rowDose: "OUS expected range for the dose", rowDrr: "AGNP expected range for the dose",
      rowNa: "Not available for this sample",
      chartOf: "{x} alone", notMeasured: "Not measured", loqShort: "Below the limit of quantification",
      cvRange: "Analytical variation ±{cv}%: {lo}–{hi}", cvNa: "Analytical variation is not available",
      lim: { ringe: "Alert limit (OUS)", tox: "Toxic range (OUS)", ringetox: "Alert limit (OUS)", fatal: "Severe/fatal poisoning reported", alert: "Alert level (AGNP)" },
      limNote: { ringe: "OUS alert (phone) limit.", tox: "Lower limit of the OUS toxic range.", ringetox: "OUS alert limit, which is also the lower limit of the toxic range.", fatal: "Comatose or fatal poisonings have been reported from about this level (OUS).", alert: "Laboratory alert level according to AGNP." },
      measuredLbl: "Measured", margin: "Margin of error", hoursAfter: "h after last dose", daysAfterInj: "days after last injection",
      inRef: "Within the OUS reference range ({r}).",
      belowRef: "Below the OUS reference range ({r}).",
      aboveRef: "Above the OUS reference range ({r}).",
      nearEdge: "The value is so close to the limit that the margin of error ({lo}–{hi}) crosses it.",
      overRinge: "Above the OUS alert limit ({v}). The laboratory normally notifies the requester at such values.",
      overTox: "In the OUS toxic range (from {v}).",
      fatal: "Comatose/fatal poisonings have been reported from approx. {v}.",
      inTrr: "Within the AGNP therapeutic reference range ({r}).",
      belowTrr: "Below the AGNP therapeutic reference range ({r}).",
      aboveTrr: "Above the AGNP therapeutic reference range ({r}).",
      overAlert: "Above the AGNP laboratory alert level ({v}).",
      trrOf: "The AGNP range applies to {x} alone ({v}).",
      inDrr: "Consistent with the expected concentration for the dose (AGNP: {r}).",
      belowDrr: "Lower than expected for the dose (AGNP: {r}). Possible causes: partial adherence, fast metabolism (e.g. induction, smoking) or timing.",
      aboveDrr: "Higher than expected for the dose (AGNP: {r}). Possible causes: slow metabolism (genetics, inhibitors), impaired renal/hepatic function or timing.",
      drrNa: "The AGNP expected range cannot be calculated: {why}",
      drrWhyDepot: "not available for depot injections.",
      drrWhyEarly: "the sample was taken too soon after the dose.",
      drrWhyLate: "too long since the last dose.",
      drrWhyMissing: "dosing schedule or time missing.",
      drrWhyDeviation: "the last intake deviates {m} min from the scheduled time. The calculation assumes regular intake according to the dosing schedule (at most {tol} min deviation).",
      drrWhySs: "steady state has probably not been reached, and the calculation assumes steady state.",
      drrNote: "The expected range (AGNP) is mean ± 1 SD in 'normal' patients (18–65 y, non-smokers, no interactions) at steady state with regular intake according to the dosing schedule ({plan}; daily dose {d}). The contribution of each dose is calculated from the time between that dose and sampling and then added up; the last dose was taken {h} h before sampling.",
      drrDev: "The last intake was {m} min from the scheduled time; the actual time has been used.",
      drrExtrap: "Calculated by adjusting AGNP table values with the half-life – interpret with caution.",
      timingOk: "The sampling time ({h} h after dose) matches the OUS reference range ({w}).",
      timingEarly: "The sample was taken {h} h after the last dose. The OUS reference range applies to samples taken {w} after the dose (just before the next dose). The concentration is probably higher than the trough and cannot be compared directly with the reference range.",
      timingLate: "The sample was taken {h} h after the last dose. The OUS reference range applies to samples taken {w} after the dose. The concentration is probably lower than with regular dosing and cannot be compared directly with the reference range.",
      agnpTimingBad: "The sampling time ({h} h) does not match the AGNP therapeutic reference range, which applies to samples taken {w} after the last dose. The AGNP range therefore cannot be applied directly to this sample.",
      agnpTimingOk: "The sampling time also matches the AGNP therapeutic reference range ({w}).",
      depotOk: "The sample was taken {d} days after the injection (interval {i} days), i.e. as a trough before the next injection.",
      depotEarly: "The sample was taken {d} days after the injection (interval {i} days). With depot injections the sample should be taken just before the next injection. The concentration is probably above the trough and cannot be compared directly with the ranges.",
      depotLate: "The sample was taken {d} days after the injection, more than a week after the planned next injection (interval {i} days). The concentration may be lower than with regular injections.",
      depotRefNote: "The OUS reference range is mainly based on oral treatment.",
      ssNot: "Steady state has probably not been reached: {d} from start/dose change to sampling (expected time to steady state: {s} days).",
      ssMaybe: "Steady state may not be fully reached: {d} from start/dose change to sampling (expected time to steady state: {s} days).",
      ssOk: "Steady state has probably been reached ({d} from start/dose change to sampling; expected {s} days).",
      ssDepotGeneric: "With depot injections, steady state is only reached after several months (approx. 4–5 half-lives).",
      doseOutside: "The dose ({d}) is outside the dose interval the OUS reference range is based on ({r}).",
      doseSpcOutside: "The dose ({d}) is outside usual dosing ({r}).",
      mpr: "Ratio {m}/{p}: {v} (AGNP normal {r}).",
      mprOut: "The ratio {m}/{p} is {v}, outside what AGNP considers normal ({r}). May indicate altered metabolism (e.g. genetics or interactions) or partial adherence.",
      noCv: "No margin of error is available for this assay.",
      cvNote: "The margin of error is ± analytical CV ({cv}%) based on the laboratory's controls.",
      cmpDays: "Time between samples", cmpAbs: "Change", cmpPct: "Change in percent", cmpCd: "Change in concentration/dose",
      cmpExpected: "Expected at new dose (linear kinetics)",
      belowLoq: "The result is reported as below the limit of quantification and is shown at the limit.",
      mv: {
        larger: "The difference is larger than expected measurement variation.",
        within: "The difference may be due to measurement variation.",
        na: "Measurement variation cannot be assessed.",
        info: "Show calculation and caveats",
        calc: "New sample {a} (analytical CV {cva}%), previous sample {b} (analytical CV {cvb}%). Difference {d}. Critical difference {cd}.",
        method: "Critical difference = 1.96 × √(SD₁² + SD₂²), where SD = CV × concentration is calculated for each sample (Jones method). The difference is considered larger than measurement variation only when it exceeds the critical difference (two-sided, 5% significance level).",
        sum: "For the sum, the CV is calculated from each component.",
        only: "Covers analytical variation only, i.e. the laboratory's measurement variation. Biological variation, sampling time, dose, adherence and interactions are not included.",
        cvSrc: "The CVs are the laboratory's upper limits for its controls ({low}% below the medium control level, otherwise {high}%). True variation is probably smaller, so the assessment is cautious.",
        reasons: {
          missing: "A concentration is missing for one of the samples.",
          invalid: "One of the concentrations is invalid.",
          belowLoq: "At least one sample is below the limit of quantification.",
          zero: "At least one sample has a concentration of 0 (not detected).",
          noCv: "No documented analytical precision (CV) is available for this assay.",
          analyte: "The samples do not concern the same analyte.",
          unit: "The samples have different units."
        }
      },
      cmpCdNote: "AGNP: intra-individual variation in concentration/dose above 20% may indicate changed adherence or pharmacokinetics (e.g. interactions).",
      cmpDiffDrr: "Expected ranges for the doses (AGNP): new dose {a}, previous dose {b}.",
      cmpDosesOus: "Doses: new {a}, previous {b}.",
      dayUnit: "days",
      srcOus: "OUS", srcAgnp: "AGNP 2026",
      sRef: "Reference range", sWin: "Sampling (hours after dose)", sDose: "Dose interval the reference range is based on", sDoseSpc: "Usual dosing (SmPC)",
      sRinge: "Alert limit", sTox: "Toxic range from", sFatal: "Comatose/fatal from approx.", sCv: "Analytical CV",
      sTrr: "Therapeutic reference range", sTime: "Time from last dose to sampling", sSs: "Time to steady state", sAlert: "Laboratory alert level",
      sLevel: "Level of recommendation for TDM", sBasis: "Basis", sMpr: "Normal metabolite/parent ratio", sDrc: "Dose-related range (DRC)",
      levels: { 1: "1 – strongly recommended", 2: "2 – recommended", 3: "3 – useful", 4: "4 – potentially useful" },
      basis: { meta: "Meta-analysis/systematic review", conc: "Concentration–effect studies", pk: "Pharmacokinetically expected range", tdm: "TDM/responder data", pet: "PET/receptor occupancy" },
      revised: "revised/new in 2026",
      drcAvail: "Available", drcNa: "Not calculated",
      sum: "sum", ofLbl: "applies to",
      footer: "TDMinfo is a support tool and does not replace clinical judgement or the laboratory's interpretive comment. Sources: OUS (internal references and the Reference Range Project 2005–2008) and the AGNP consensus guidelines 2026 (Hart XM et al., Pharmacopsychiatry 2026;59:166–295). No information is stored or sent – everything is calculated in the browser. Data updated {d}.",
      themeAuto: "Theme: follows device", themeLight: "Theme: light", themeDark: "Theme: dark",
      tipRingeT: "OUS alert limit", tipToxT: "OUS toxic range",
      tipRefBody: "Based on the Reference Range Project (10th–90th percentile at usual doses).",
      tipLevel: "Level of recommendation for TDM", tipBasis: "Basis",
      noTrr: "AGNP gives no therapeutic range for this drug.",
      litDose: "Lithionit 42 mg = 6 mmol Li⁺",
      cvShort: "CV"
    }
  };

  /* ------------------------------------------------------------------
     2. TILSTAND
     ------------------------------------------------------------------ */
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var prefs = {};
  try { prefs = JSON.parse(store("tdmPrefs") || "{}") || {}; } catch (e) { prefs = {}; }

  /* Hver prøve er et selvstendig objekt i S.samples. Første prøve er den
     aktuelle; resten er tidligere prøver (brukergrensesnittet viser foreløpig én).
     Ordinær doseringsplan (plan / depot*) holdes adskilt fra faktisk siste
     inntak (lastId, sameDay, actual*, injDate). */
  var rowSeq = 0;
  function newRow(dose, time) { return { id: "r" + (++rowSeq), dose: dose == null ? null : dose, time: time || "" }; }
  function newSample(d, sDate) {
    var s = { form: "tablet", formulation: null, plan: [newRow()],
      lastId: null, sameDay: false, actualOn: false, actualDate: "", actualTime: "",
      depotId: null, depotDose: null, interval: null, injDate: "",
      ssMode: null, startDate: "", sDate: sDate == null ? PK.isoDate(new Date()) : sDate, sTime: "", values: {}, lt: {}, editPlan: false };
    if (d && d.depot) s.depotId = d.depot[0].id;
    return s;
  }
  // Tidligere prøve: kopier den ordinære doseringsplanen, men ikke faktisk inntak eller prøvetidspunkt.
  function copySample(a) {
    var b = newSample(drug(), "");
    ["form", "formulation", "depotId", "depotDose", "interval"].forEach(function (k) { b[k] = a[k]; });
    b.plan = a.plan.map(function (r) { return newRow(r.dose, r.time); });
    return b;
  }
  var S = {
    lang: prefs.lang || ((navigator.language || "nb").slice(0, 2) === "en" ? "en" : "nb"),
    units: prefs.units || "mol",
    detail: false,
    ack: {},
    view: "form",
    drugId: null,
    samples: [],
    errors: {}
  };
  S.samples = [newSample(null)];
  function savePrefs() { store("tdmPrefs", JSON.stringify({ lang: S.lang, units: S.units })); }
  function t(k) { return T[S.lang][k]; }
  function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  function drug() { return DRUGS.find(function (d) { return d.id === S.drugId; }) || null; }
  function nm(o) { return o ? (o[S.lang] || o.nb || o.no) : ""; }
  function dname(d) { return S.lang === "en" ? d.en : d.no; }
  function aname(a) { return S.lang === "en" ? a.en : a.no; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ------------------------------------------------------------------
     3. ENHETER (internt alltid nmol/L)
     ------------------------------------------------------------------ */
  var FACT = { nmol: 1, umol: 1e3, mmol: 1e6 };
  function baseUnit(d) { return d.unit || "nmol"; }
  function qtyMw(d, q) {
    if (q === "sum") return d.analytes[0].mw;
    var a = d.analytes.find(function (x) { return x.key === q; });
    return a ? a.mw : d.analytes[0].mw;
  }
  function gramMode(d) { return S.units === "g" && baseUnit(d) !== "mmol"; }
  function unitLabel(d) {
    var b = baseUnit(d);
    if (gramMode(d)) return b === "umol" ? "µg/mL" : "ng/mL";
    return b === "umol" ? "µmol/L" : b === "mmol" ? "mmol/L" : "nmol/L";
  }
  // nmol/L -> visningsenhet
  function toDisp(d, q, nmol) {
    if (nmol == null || isNaN(nmol)) return null;
    var b = baseUnit(d);
    if (gramMode(d)) { var ngml = nmol * qtyMw(d, q) / 1000; return b === "umol" ? ngml / 1000 : ngml; }
    return nmol / FACT[b];
  }
  function fromDisp(d, q, v) {
    if (v == null || isNaN(v)) return null;
    var b = baseUnit(d);
    if (gramMode(d)) { var ngml = b === "umol" ? v * 1000 : v; return ngml * 1000 / qtyMw(d, q); }
    return v * FACT[b];
  }
  function ousToN(d, v) { return v == null ? null : v * FACT[baseUnit(d)]; }
  function agnpToN(d, q, v) {
    if (v == null) return null;
    if (d.agnp && d.agnp.unit === "mmol") return v * 1e6;
    return v * 1000 / qtyMw(d, q);
  }

  function num(v, dec) {
    if (v == null || isNaN(v)) return "–";
    var a = Math.abs(v);
    if (dec == null) dec = a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3;
    var s = v.toLocaleString(S.lang === "en" ? "en-GB" : "nb-NO", { minimumFractionDigits: 0, maximumFractionDigits: dec });
    return s.replace(/ /g, " ");
  }
  function cfmt(d, q, nmol) { return num(toDisp(d, q, nmol)) + " " + unitLabel(d); }
  function rfmt(d, q, lo, hi) { return num(toDisp(d, q, lo)) + "–" + num(toDisp(d, q, hi)) + " " + unitLabel(d); }
  function parseNum(s) { if (s == null) return null; s = String(s).trim().replace(/\s/g, "").replace(",", "."); if (s === "") return null; var v = Number(s); return isFinite(v) ? v : NaN; }
  function doseUnit(d) { return d.doseUnit === "mmol" ? "mmol" : "mg"; }
  function dfmt(d, v) { return num(v, 2) + " " + doseUnit(d); }

  /* ------------------------------------------------------------------
     4. BEREGNINGER
     ------------------------------------------------------------------ */
  function qtyLabel(d, q) {
    if (q === "sum") return nm(d.sumLabel) || t("sum");
    var a = d.analytes.find(function (x) { return x.key === q; });
    return a ? aname(a) : dname(d);
  }
  function qtyValue(d, s, q) {
    if (q === "sum") {
      var tot = 0, any = false, missing = false;
      d.analytes.forEach(function (a) { if (a.optional) return; var v = s.values[a.key]; if (v == null || isNaN(v)) missing = true; else { tot += v; any = true; } });
      return any && !missing ? tot : null;
    }
    var v = s.values[q]; return v == null || isNaN(v) ? null : v;
  }
  // Analyttene en størrelse består av (summen: alle unntatt valgfrie).
  function qtyAnalytes(d, q) { return d.analytes.filter(function (a) { return q === "sum" ? !a.optional : a.key === q; }); }
  // Er en av analyttene oppgitt som under kvantifiseringsgrensen («<»)?
  function qtyBelowLoq(d, s, q) { return qtyAnalytes(d, q).some(function (a) { return !!(s.lt && s.lt[a.key]); }); }
  // Analytisk CV (%) for en størrelse; kvadratsum for summer.
  function qtyCv(d, s, q) {
    var list = qtyAnalytes(d, q);
    var tot = 0, varSum = 0;
    for (var i = 0; i < list.length; i++) {
      var a = list[i], v = s.values[a.key];
      if (v == null || isNaN(v)) return null;
      if (a.qcm == null) return null;
      var cv = v < a.qcm ? DATA.cv.low : DATA.cv.high;
      varSum += Math.pow(cv / 100 * v, 2); tot += v;
    }
    return tot > 0 ? Math.sqrt(varSum) / tot * 100 : null;
  }

  function drcSet(d, s) {
    if (!d.drc) return null;
    var keys = Object.keys(d.drc);
    var k = s.formulation && d.drc[s.formulation] ? s.formulation : keys[0];
    return d.drc[k];
  }
  // Forventet område (AGNP DRR) i nmol/L ut fra doseringsplanen (se pk.js).
  // Vises ikke når opplysningene eller modellens forutsetninger mangler.
  function calcDrr(d, s, R) {
    if (s.form === "depot") return { why: t("drrWhyDepot") };
    var set = drcSet(d, s);
    if (!set) return { why: nm(d.drcNote) || "–" };
    var tm = R.tm;
    if (!PK.planRows(s.plan).length || !tm.last || tm.sMs == null) return { why: t("drrWhyMissing") };
    if (tm.last.devMin > PK.DEVIATION_TOL_MIN) return { why: fill(t("drrWhyDeviation"), { m: num(tm.last.devMin, 0), tol: PK.DEVIATION_TOL_MIN }) };
    if (R.ssCls === "not") return { why: t("drrWhySs") };
    var res = PK.drrSum(d, set, PK.streams(s.plan, tm.last, tm.sMs));
    if (res.why) return { why: res.why === "early" ? t("drrWhyEarly") : res.why === "late" ? t("drrWhyLate") : t("drrWhyMissing") };
    var conv = function (x) { return agnpToN(d, set.of, x); };
    return { of: set.of, mean: conv(res.v[0]), lo: conv(res.v[1]), hi: conv(res.v[2]), extrap: res.extrap, devMin: tm.last.devMin };
  }
  // Doseringsplanen som tekst, f.eks. «25 mg 08:00 + 75 mg 20:00»
  function planText(d, s) { return PK.planRows(s.plan).map(function (r) { return dfmt(d, r.dose) + " " + r.time; }).join(" + "); }
  function perDayTxt() { return S.lang === "en" ? "/day" : "/døgn"; }
  // Kort dosebeskrivelse til sammenligning og tidslinje
  function doseTxt(d, s, R) { return s.form === "depot" ? dfmt(d, s.depotDose) + " / " + num(s.interval) + " " + t("dayUnit") : dfmt(d, R.daily) + perDayTxt(); }
  // 10.–90. persentil ved gitt døgndose (lineær interpolasjon mellom tabelldoser)
  function doseInterval(d, daily) {
    var DT = d.doseTab, ds = DT.doses, last = ds.length - 1;
    if (daily < ds[0] - 1e-9 || daily > ds[last] + 1e-9) return null;
    var tabs = DT.tabs.filter(function (x) { return x.of === d.measure; });
    if (!tabs.length) tabs = DT.tabs;
    return tabs.map(function (tb) {
      for (var k = 0; k <= last; k++) if (Math.abs(ds[k] - daily) < 1e-9)
        return { of: tb.of, lo: ousToN(d, tb.p10[k]), med: ousToN(d, tb.med[k]), hi: ousToN(d, tb.p90[k]), n: tb.n[k] };
      for (k = 0; k < last; k++) if (daily > ds[k] && daily < ds[k + 1]) {
        var f = (daily - ds[k]) / (ds[k + 1] - ds[k]), L2 = function (a) { return ousToN(d, a[k] + f * (a[k + 1] - a[k])); };
        return { of: tb.of, lo: L2(tb.p10), med: L2(tb.med), hi: L2(tb.p90), interp: fill(t("doseInterp"), { a: num(ds[k]) + " mg", b: num(ds[k + 1]) + " mg" }) };
      }
      return null;
    }).filter(Boolean);
  }
  function reviewBadge(d) {
    if (!d.review || !d.review.length) return "";
    var tt = t("reviewTitle") + ": " + d.review.map(nm).join(" ");
    return '<span class="rv" title="' + esc(tt) + '" aria-label="' + esc(tt) + '">!</span>';
  }
  function windowOk(h, w, tol) { return h >= w[0] - tol && h <= w[1] + tol; }
  function winTxt(w) { return w[0] === w[1] ? num(w[0]) + " t" : num(w[0]) + "–" + num(w[1]) + " t"; }
  function winTxtL(w) { var u = S.lang === "en" ? " h" : " t"; return w[0] === w[1] ? num(w[0]) + u : num(w[0]) + "–" + num(w[1]) + u; }
  function depotOf(d, s) { return (d.depot || []).find(function (x) { return x.id === s.depotId; }) || null; }

  /* ---------- Tolkningsgrunnlag ----------
     Én felles vurdering av om forutsetningene for hvert område er oppfylt.
     Brukes av bekreftelsestrinnet, grafen og vurderingsboksene, så de ikke kan
     gi motstridende budskap. Grenser for toksisitet påvirkes ikke. */
  var AREAS = ["ref", "trr", "dose", "drr", "mpr"];
  function ssState(d, s) {
    if (s.ssMode === "stable") return { cls: "ok" };
    var ss = ssExpected(d, s), days = s.ssMode === "recent" ? PK.daysBetween(s.startDate, s.sDate) : null;
    if (days != null && days >= 0 && ss) return { cls: PK.ssStatus(days, ss), days: days };
    return { cls: "unknown", days: days };
  }
  function basisOf(d, s, r) {
    var iss = [], h = num(r.hours, 1), r1 = function (x) { return x == null ? "" : Math.round(x * 10) / 10; };
    // hv/w: tid etter dose og gyldig prøvetid, brukt i teksten i bekreftelsesvinduet
    function add(k, areas, v, short, hv, w) { iss.push({ k: k, areas: areas, sig: [d.id, k].concat(v).join("|"), short: short, hv: hv, w: w }); }
    if (s.form === "depot") {
      if (!r.timingOus) { var o = { d: num(r.tm.days, 1), i: num(s.interval) }; add("timeDepot", ["ref", "trr", "dose", "mpr"], [r1(r.tm.days), s.interval], fill(t("wDepot"), o), o.d + " " + t("dayUnit")); }
    } else {
      var w = winTxtL(d.ous.window || [12, 24]), hv = winTxtL([r1(r.hours), r1(r.hours)]);
      if (!r.timingOus) add("timeOus", ["ref", "dose", "mpr"], [r1(r.hours)], fill(t("wTime"), { h: h, w: w }), hv, w);
      if (!r.timingAgnp && d.agnp && d.agnp.trr) { var aw = winTxtL(d.agnp.time); add("timeAgnp", ["trr"], [r1(r.hours)], fill(t("wTime"), { h: h, w: aw }), hv, aw); }
    }
    if (r.ssCls !== "ok") {
      var K = r.ssCls === "not" ? "Not" : r.ssCls === "maybe" ? "Maybe" : "Unknown";
      add("ss" + K, AREAS, [s.ssMode, r.ssDays], t("wSs" + K));
    }
    var lim = {};
    AREAS.forEach(function (a) { lim[a] = iss.some(function (x) { return x.areas.indexOf(a) >= 0; }); });
    return { issues: iss, limited: lim, pkOk: !lim.ref };
  }
  // Kort begrunnelse til tekster: «fordi prøven er tatt … og steady state …»
  function whyTxt(B, area) {
    return B.issues.filter(function (x) { return !area || x.areas.indexOf(area) >= 0; }).map(function (x) { return x.short; }).join(t("wAnd"));
  }
  // Områder som faktisk vises for prøven (styrer om bekreftelse trengs)
  function shownAreas(d, R) {
    return { ref: true, trr: !!(d.agnp && d.agnp.trr), dose: !!(R.dose && R.dose.length), drr: !!(R.drr && !R.drr.why), mpr: false };
  }
  // Forbehold som gjelder viste områder, per prøve; ack = allerede bekreftet
  function basisIssues(d, Rs) {
    var out = [];
    Rs.forEach(function (R, i) {
      if (!R || !R.basis) return;
      var sh = shownAreas(d, R);
      R.basis.issues.forEach(function (x) {
        var areas = x.areas.filter(function (a) { return sh[a]; });
        if (areas.length) out.push({ i: i, x: x, areas: areas, key: i + "|" + x.sig, ack: !!S.ack[i + "|" + x.sig] });
      });
    });
    return out;
  }

  // Full vurdering av én prøve
  function evaluate(d, s) {
    var q = d.measure, r = { notes: [], q: q };
    r.value = qtyValue(d, s, q);
    r.cv = qtyCv(d, s, q);
    r.belowLoq = qtyBelowLoq(d, s, q);
    r.tm = timing(s);
    r.hours = r.tm.hours;
    r.daily = s.form === "depot" ? (s.depotDose > 0 && s.interval > 0 ? s.depotDose / s.interval : null) : PK.dailyDose(s.plan);
    r.timingOus = true; r.timingAgnp = true;
    var N = r.notes;
    (d.review || []).forEach(function (x) { N.push(["rev", t("reviewTitle") + ": " + nm(x), "rev"]); });

    // Tidspunkt
    if (s.form === "depot") {
      var dd = r.tm.days, iv = s.interval;
      if (iv > 0 && dd != null) {
        var lo = iv - Math.max(2, 0.15 * iv);
        if (dd < lo) { r.timingOus = r.timingAgnp = false; N.push(["err", fill(t("depotEarly"), { d: num(dd, 1), i: num(iv) }), "time"]); }
        else if (dd > iv + 7) { r.timingOus = r.timingAgnp = false; N.push(["err", fill(t("depotLate"), { d: num(dd, 1), i: num(iv) }), "time"]); }
        else N.push(["ok", fill(t("depotOk"), { d: num(dd, 1), i: num(iv) }), "time"]);
      }
      N.push(["info", t("depotRefNote"), "time"]);
    } else if (r.hours != null) {
      var w = d.ous.window || [12, 24], tol = d.ous.windowTol != null ? d.ous.windowTol : 1;
      if (!windowOk(r.hours, w, tol)) {
        r.timingOus = false;
        N.push(["err", fill(r.hours < w[0] ? t("timingEarly") : t("timingLate"), { h: num(r.hours, 1), w: winTxtL(w) }), "time"]);
      } else N.push(["ok", fill(t("timingOk"), { h: num(r.hours, 1), w: winTxtL(w) }), "time"]);
      if (d.agnp && d.agnp.time) {
        var aw = d.agnp.time, at = aw[0] === aw[1] ? Math.max(1, 0.1 * aw[0]) : 1;
        r.timingAgnp = windowOk(r.hours, aw, at);
        if (!r.timingAgnp) N.push([r.timingOus ? "warn" : "err", fill(t("agnpTimingBad"), { h: num(r.hours, 1), w: winTxtL(aw) }), "time"]);
        else N.push(["ok", fill(t("agnpTimingOk"), { w: winTxtL(aw) }), "time"]);
      }
    }

    // Steady state: brukerens aktive valg (stabil / nylig endring med dato / ukjent)
    var ss = ssExpected(d, s), sst = ssState(d, s);
    r.ssCls = sst.cls; r.ssDays = sst.days;
    var ssO = { d: num(sst.days) + " " + t("dayUnit"), s: ss ? rangeTxt(ss) : "–" };
    if (s.ssMode === "stable") N.push(["ok", fill(t(ss ? "ssStable" : "ssStableNoExp"), ssO), "ss"]);
    else if (sst.cls === "unknown") N.push(["warn", fill(t(ss ? "ssUnknown" : "ssUnknownNoExp"), ssO), "ss"]);
    else N.push([sst.cls === "ok" ? "ok" : "warn", fill(t(sst.cls === "not" ? "ssNot" : sst.cls === "maybe" ? "ssMaybe" : "ssOk"), ssO), "ss"]);
    if (s.form === "depot" && !ss) N.push(["info", t("ssDepotGeneric"), "ss"]);

    // Tolkningsgrunnlaget vurderes før selve tolkningen (se basisOf)
    var B = r.basis = basisOf(d, s, r), L = B.limited;

    if (r.value == null) return r;
    var v = r.value, cvF = r.cv != null ? r.cv / 100 : 0;
    r.lo = v * (1 - cvF); r.hi = v * (1 + cvF);

    // OUS
    var ref = [ousToN(d, d.ous.ref[0]), ousToN(d, d.ous.ref[1])];
    var rt = rfmt(d, q, ref[0], ref[1]);
    var cls = v < ref[0] ? "below" : v > ref[1] ? "above" : "in";
    r.refCls = cls; r.refTxt = rt;
    if (L.ref) N.push(["info", fill(t("refLimited"), { r: rt, why: whyTxt(B, "ref") }), "ref"]);
    else N.push([cls === "in" ? "ok" : "warn", fill(t(cls === "in" ? "inRef" : cls === "below" ? "belowRef" : "aboveRef"), { r: rt }), "ref"]);
    if (!L.ref && cvF && ((r.lo < ref[0] && r.hi > ref[0]) || (r.lo < ref[1] && r.hi > ref[1])))
      N.push(["warn", fill(t("nearEdge"), { lo: num(toDisp(d, q, r.lo)), hi: cfmt(d, q, r.hi) }), "ref"]);
    var ringe = ousToN(d, d.ous.ringe), tox = ousToN(d, d.ous.tox), fatal = ousToN(d, d.ous.fatal);
    r.toxCls = tox != null && v >= tox ? "tox" : ringe != null && v >= ringe ? "ringe" : (ringe != null || tox != null) ? "ok" : "none";
    if (tox != null && v >= tox) N.push(["err", fill(t("overTox"), { v: cfmt(d, q, tox) }), "tox"]);
    else if (ringe != null && v >= ringe) N.push(["warn", fill(t("overRinge"), { v: cfmt(d, q, ringe) }), "tox"]);
    if (fatal != null && v >= 0.5 * fatal) N.push(["err", fill(t("fatal"), { v: cfmt(d, q, fatal) }), "tox"]);
    if (d.ous.note) N.push(["info", nm(d.ous.note), "ref"]);

    // Dose i forhold til doseintervallet
    if (r.daily != null && s.form !== "depot") {
      var dr = d.ous.dose || d.ous.doseSpc;
      if (dr && (r.daily < dr[0] - 1e-9 || r.daily > dr[1] + 1e-9))
        N.push(["info", fill(t(d.ous.dose ? "doseOutside" : "doseSpcOutside"), { d: dfmt(d, r.daily), r: num(dr[0]) + "–" + num(dr[1]) + " " + doseUnit(d) }), "dose"]);
    }

    // AGNP terapeutisk område
    if (d.agnp && d.agnp.trr) {
      var aq = d.agnp.of, av = qtyValue(d, s, aq);
      var tr = [agnpToN(d, aq, d.agnp.trr[0]), agnpToN(d, aq, d.agnp.trr[1])];
      r.trr = { of: aq, lo: tr[0], hi: tr[1], value: av };
      if (av != null) {
        var tt = rfmt(d, aq, tr[0], tr[1]);
        var c2 = av < tr[0] ? "belowTrr" : av > tr[1] ? "aboveTrr" : "inTrr";
        if (L.trr) N.push(["info", fill(t("trrLimited"), { r: tt, why: whyTxt(B, "trr") }), "ref"]);
        else { r.trrCls = c2; r.trrTxt = tt; N.push([c2 === "inTrr" ? "ok" : "warn", fill(t(c2), { r: tt }), "ref"]); }
        if (aq !== q) N.push(["info", fill(t("trrOf"), { x: qtyLabel(d, aq), v: cfmt(d, aq, av) }), "ref"]);
      }
    }
    // AGNP varslingsgrense: overskridelse vises alltid, også når markøren er skjult
    if (d.agnp && d.agnp.alert != null) {
      var alq = d.agnp.of, alv = qtyValue(d, s, alq), al = agnpToN(d, alq, d.agnp.alert);
      r.alert = { of: alq, v: al };
      if (alv != null && alv >= al) N.push(["err", fill(t("overAlert"), { v: cfmt(d, alq, al) }), "tox"]);
    }
    // OUS forventet for dose (konsentrasjoner ved ulike doser)
    if (d.doseTab) {
      var DT = d.doseTab;
      if (s.form === "depot") N.push(["info", r.doseWhy = t("doseNaDepot"), "dose"]);
      else if (r.daily == null) r.doseWhy = t("drrWhyMissing");
      else {
        var iv2 = doseInterval(d, r.daily);
        if (!iv2) N.push(["info", r.doseWhy = fill(t("doseNaRange"), { a: num(DT.doses[0]), b: num(DT.doses[DT.doses.length - 1]) + " " + doseUnit(d) }), "dose"]);
        else {
          r.dose = iv2;
          iv2.forEach(function (x) {
            var xv = qtyValue(d, s, x.of); if (xv == null) return;
            if (L.dose) { N.push(["info", fill(t("doseLimited"), { r: rfmt(d, x.of, x.lo, x.hi), why: whyTxt(B, "dose") }) + (x.of !== q ? " " + fill(t("doseOf"), { x: qtyLabel(d, x.of) }) : ""), "dose"]); return; }
            var o = { dose: x.interp ? dfmt(d, r.daily) + " (" + x.interp + ")" : dfmt(d, r.daily), r: rfmt(d, x.of, x.lo, x.hi), m: cfmt(d, x.of, x.med), n: x.n ? fill(t("doseN"), { n: x.n }) : "" };
            var c4 = xv < x.lo ? "belowDose" : xv > x.hi ? "aboveDose" : "inDose";
            if (!r.doseCls || c4 !== "inDose") r.doseCls = c4;
            N.push([c4 === "inDose" ? "ok" : "warn", fill(t(c4), o) + (x.of !== q ? " " + fill(t("doseOf"), { x: qtyLabel(d, x.of) }) : ""), "dose"]);
          });
        }
      }
    }
    // AGNP forventet for dose
    if (d.drc) {
      var drr = calcDrr(d, s, r);
      r.drr = drr;
      if (drr.why) N.push(["info", fill(t("drrNa"), { why: drr.why }), "dose"]);
      else if (L.drr) N.push(["info", fill(t("drrLimited"), { r: rfmt(d, drr.of, drr.lo, drr.hi), why: whyTxt(B, "drr") }), "dose"]);
      else {
        var dv = qtyValue(d, s, drr.of), dtt = rfmt(d, drr.of, drr.lo, drr.hi);
        if (dv != null) {
          var c3 = r.drrCls = dv < drr.lo ? "belowDrr" : dv > drr.hi ? "aboveDrr" : "inDrr";
          N.push([c3 === "inDrr" ? "ok" : "warn", fill(t(c3), { r: dtt }), "dose"]);
        }
        N.push(["info", fill(t("drrNote"), { plan: planText(d, s), d: dfmt(d, r.daily), h: num(r.hours, 1) }) + (drr.devMin > 0 ? " " + fill(t("drrDev"), { m: num(drr.devMin, 0) }) : "") + (drr.extrap ? " " + t("drrExtrap") : ""), "dose"]);
      }
    }
    // Metabolitt/morstoff
    if (d.mpr) {
      var m = s.values[d.mpr.pair[0]], p = s.values[d.mpr.pair[1]];
      if (m != null && p > 0 && !isNaN(m)) {
        var ratio = m / p, rr = s.form === "depot" && d.mpr.rangeDepot ? d.mpr.rangeDepot : d.mpr.range;
        var ma = d.analytes.find(function (a) { return a.key === d.mpr.pair[0]; }), pa = d.analytes.find(function (a) { return a.key === d.mpr.pair[1]; });
        var o = { m: aname(ma), p: aname(pa), v: num(ratio, 2), r: num(rr[0], 2) + "–" + num(rr[1], 2) };
        r.mpr = ratio;
        if (L.mpr) N.push(["info", fill(t("mprLimited"), Object.assign({ why: whyTxt(B, "mpr") }, o)), "mpr"]);
        else N.push([ratio < rr[0] || ratio > rr[1] ? "warn" : "ok", fill(t(ratio < rr[0] || ratio > rr[1] ? "mprOut" : "mpr"), o), "mpr"]);
      }
    }
    if (r.cv == null) N.push(["info", t("noCv"), "ref"]);
    if (r.belowLoq) N.push(["info", t("belowLoq"), "ref"]);
    return r;
  }

  /* ------------------------------------------------------------------
     5. SKJEMA
     ------------------------------------------------------------------ */
  var app = document.getElementById("app");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ikoner (samme strekstil som vurderingsboksene) ---------- */
  var IC = {
    drug: '<rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.6 8.6l4.8 6.8"/>',
    duration: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
    dosing: '<path d="M4 6.5h9M4 12h9M4 17.5h9"/><circle cx="18" cy="6.5" r="1.6"/><circle cx="18" cy="12" r="1.6"/><circle cx="18" cy="17.5" r="1.6"/>',
    sample: '<path d="M9 3h6M10 3v12.5a2 2 0 0 0 4 0V3"/><path d="M10 10h4"/>',
    prev: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v3.5h3.5"/><path d="M12 8v4l2.5 1.5"/>',
    plan: '<path d="M4.5 9a7.5 7.5 0 0 1 13-4l2 2"/><path d="M19.5 3.5V7H16"/><path d="M19.5 15a7.5 7.5 0 0 1-13 4l-2-2"/><path d="M4.5 20.5V17H8"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    last: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/>',
    conc: '<path d="M12 3.5c3.2 4 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.3-6 5.5-10z"/>',
    plus: '<path d="M12 6v12M6 12h12"/>',
    x: '<path d="M7 7l10 10M17 7L7 17"/>',
    chev: '<path d="M6.5 9.5 12 15l5.5-5.5"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".7" fill="currentColor"/>',
    hourglass: '<path d="M7 3.5h10M7 20.5h10M8 3.5c0 4.5 8 4.5 8 8.5s-8 4-8 8.5M16 3.5c0 4.5-8 4.5-8 8.5s8 4 8 8.5"/>',
    question: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.7"/><circle cx="12" cy="16.9" r=".7" fill="currentColor"/>',
    sugg: '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.1v.1h5v-.1c0-.8.4-1.5 1.1-2.1A6 6 0 0 0 12 3z"/>'
  };
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function ic(k, cls) { return '<svg class="' + (cls || "ic") + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[k] + "</svg>"; }
  function cardHead(k, title, extra) { return '<div class="card-head"><h2>' + ic(k) + "<span>" + title + "</span></h2>" + (extra || "") + "</div>"; }
  function subHead(k, title, extra) { return '<div class="sub-head"><h3>' + ic(k, "ic sm") + title + "</h3>" + (extra || "") + "</div>"; }

  /* ---------- Hjelpere ---------- */
  function seg(cls, label, items) {
    return '<div class="seg ' + (cls || "") + '" role="group" aria-label="' + esc(label) + '">' + items.map(function (x) {
      return '<button type="button" data-act="' + x.act + '"' + (x.v != null ? ' data-v="' + esc(String(x.v)) + '"' : "") + ' aria-pressed="' + !!x.on + '">' + x.html + "</button>";
    }).join("") + "</div>";
  }
  function chip(f, v, label, on) { return '<button type="button" class="chip" data-act="chip" data-f="' + f + '" data-v="' + esc(String(v)) + '" aria-pressed="' + (!!on) + '">' + esc(label) + "</button>"; }
  function chipsRow(html) { return html ? '<div class="chips">' + html + "</div>" : ""; }
  function errs(i) { return S.errors[i] || {}; }
  function inv(i, k) { return errs(i)[k] ? " invalid" : ""; }
  function fmtInput(v) { if (v == null || isNaN(v)) return ""; var r = Math.round(v * 1000) / 1000; return num(r, 3).replace(/\s/g, ""); }
  function errLine(i, k) { return errs(i)[k] ? '<p class="err-text">' + t("err")[k] + "</p>" : ""; }
  function dateInput(i, f, label, opt) {
    var s = S.samples[i];
    return '<div class="field"><label for="' + f + i + '">' + label + (opt ? ' <span class="opt">(' + t("optional") + ")</span>" : "") + "</label>" +
      '<input class="input' + inv(i, f) + '" type="date" id="' + f + i + '" data-f="' + f + '" value="' + esc(s[f] || "") + '"></div>';
  }
  function clockInput(i, f, label, extraAttr) {
    var s = S.samples[i];
    return '<div class="field"><label for="' + f + i + '">' + label + "</label>" +
      '<input class="input clock' + inv(i, f) + '" id="' + f + i + '" data-f="' + f + '" type="time" autocomplete="off" value="' + esc(s[f] || "") + '"' + (extraAttr || "") + "></div>";
  }
  function unitField(i, f, label, unit, val, attrs) {
    return '<div class="field"><label for="' + f + i + '">' + label + '</label><div class="with-unit"><input class="input' + inv(i, f) + '" id="' + f + i + '" data-f="' + f + '" inputmode="decimal" autocomplete="off" value="' + esc(fmtInput(val)) + '"' + (attrs || "") + '><span class="unit">' + esc(unit) + "</span></div></div>";
  }

  /* ---------- Doseforslag (samme utvalg som før: preparatomtale/OUS-doser) ---------- */
  var NICE = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 9, 10, 12.5, 15, 20, 25, 30, 37.5, 40, 50, 60, 75, 80, 100, 120, 125, 150, 175, 200, 225, 250, 300, 375, 400, 450, 500, 600, 800, 1000, 1200];
  function doseSuggestions(d, s) {
    if (s.form === "depot") { var p = depotOf(d, s); return p && p.doses ? p.doses : []; }
    if (d.id === "litium") return [6, 12, 18, 24];
    var list = d.doseTab ? d.doseTab.doses.slice() : null;
    if (!list) {
      var r = d.ous.dose || d.ous.doseSpc || (d.id === "lamotrigin" ? [25, 300] : null);
      if (!r) return [];
      list = NICE.filter(function (x) { return x >= r[0] - 1e-9 && x <= r[1] + 1e-9; });
    }
    if (list.length > 9) { var step = (list.length - 1) / 8, out = []; for (var k = 0; k < 9; k++) out.push(list[Math.round(k * step)]); list = out.filter(function (x, j, a) { return a.indexOf(x) === j; }); }
    return list;
  }
  // Dosefelt med en liten knapp inni som viser forslagene ved hover eller trykk
  function doseInput(attrs, val, unit, list, invalid) {
    var has = list.length > 0;
    var h = '<div class="with-unit dose' + (has ? " sugg" : "") + '"><input class="input' + (invalid ? " invalid" : "") + '" ' + attrs + ' inputmode="decimal" autocomplete="off" value="' + esc(fmtInput(val)) + '"><span class="unit">' + esc(unit) + "</span>";
    if (has) h += '<button type="button" class="sugg-btn" data-act="sugg" tabindex="-1" aria-haspopup="true" aria-expanded="false" aria-label="' + esc(t("sugg")) + '" title="' + esc(t("sugg")) + '">' + ic("sugg", "ic sm") + "</button>" +
      '<div class="sugg-pop" role="menu"><span class="sugg-h">' + t("sugg") + "</span>" + list.map(function (x) {
        return '<button type="button" role="menuitem" data-act="pickDose" data-v="' + x + '"' + (val === x ? ' aria-current="true"' : "") + ">" + esc(num(x) + " " + unit) + "</button>";
      }).join("") + "</div>";
    return h + "</div>";
  }

  /* Forslagslisten flyttes ut i et eget lag (portal) øverst i siden mens den er åpen,
     og legges over eller under feltet etter hvor det er plass i visningsområdet. */
  var portal = document.createElement("div"); portal.className = "portal"; document.body.appendChild(portal);
  function openWraps() { return [].slice.call(app.querySelectorAll(".sugg.open")); }
  function placeSugg(w) {
    var pop = w._pop; if (!pop) return;
    var r = w.getBoundingClientRect(), gap = 6, vw = document.documentElement.clientWidth;
    pop.style.minWidth = Math.round(r.width) + "px";
    var ph = pop.offsetHeight, pw = pop.offsetWidth, below = window.innerHeight - r.bottom, up = below < ph + gap + 8 && r.top > below;
    pop.dataset.side = up ? "top" : "bottom";
    pop.style.top = Math.round(up ? r.top - ph - gap : r.bottom + gap) + "px";
    pop.style.left = Math.round(Math.max(8, Math.min(r.left, vw - pw - 8))) + "px";
  }
  function setSugg(w, on) {
    clearTimeout(w._t);
    if (on === w.classList.contains("open")) return;
    w.classList.toggle("open", on); w.querySelector(".sugg-btn").setAttribute("aria-expanded", String(on));
    if (on) { var pop = w.querySelector(".sugg-pop"); pop._owner = w; w._pop = pop; portal.appendChild(pop); placeSugg(w); }
    else { w._hover = false; if (w._pop) { w.appendChild(w._pop); w._pop = null; } }
  }
  function closeSugg(except) { openWraps().forEach(function (w) { if (w !== except) setSugg(w, false); }); }
  function suggOf(el) { if (!el || !el.closest) return null; var p = el.closest(".sugg-pop"); return p && p._owner ? p._owner : el.closest(".sugg"); }
  function inSugg(w, el) { return !!el && (w.contains(el) || (!!w._pop && w._pop.contains(el))); }
  window.addEventListener("scroll", function () { openWraps().forEach(placeSugg); }, { passive: true });
  window.addEventListener("resize", function () { openWraps().forEach(placeSugg); });
  // Mus: listen vises når pekeren er over knappen, og blir stående så lenge pekeren er over feltet eller listen
  document.addEventListener("pointerover", function (e) {
    if (e.pointerType !== "mouse") return;
    var w = suggOf(e.target); if (!w) return;
    clearTimeout(w._t);
    if (e.target.closest(".sugg-btn") && !w.classList.contains("open")) { closeSugg(w); setSugg(w, true); w._hover = true; }
  });
  document.addEventListener("pointerout", function (e) {
    if (e.pointerType !== "mouse") return;
    var w = suggOf(e.target); if (!w || !w.classList.contains("open") || inSugg(w, e.relatedTarget)) return;
    w._t = setTimeout(function () { if (w._pop && w._pop.contains(document.activeElement)) return; setSugg(w, false); }, 200);
  });
  // Klikk/trykk på knappen åpner og lukker; valg i listen fyller inn dosen
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest('[data-act="sugg"], [data-act="pickDose"]'), w = b && suggOf(b);
    if (!w) { if (!suggOf(e.target)) closeSugg(); return; }
    closeSugg(w);
    if (b.dataset.act === "sugg") {
      if (w._hover) { w._hover = false; return; }
      setSugg(w, !w.classList.contains("open"));
      if (w._pop && e.detail === 0) w._pop.querySelector("button").focus();
      return;
    }
    var i = sampleOf(w), s = S.samples[i], v = +b.dataset.v, row = w.closest("[data-row]");
    setSugg(w, false);
    if (row) { var r = s.plan.find(function (x) { return x.id === row.dataset.row; }); if (r) { r.dose = v; clearErr(i, "dose_" + r.id); } }
    else { s.depotDose = v; clearErr(i, "depotDose"); }
    rerenderKeep();
  });
  document.addEventListener("keydown", function (e) {
    var w = e.key === "Escape" && openWraps()[0];
    if (w) { setSugg(w, false); w.querySelector(".sugg-btn").focus(); }
  });

  /* ---------- Tidspunkter for en prøve ---------- */
  function actualOf(s) { return s.actualOn ? { date: s.actualDate, time: s.actualTime } : null; }
  function timing(s) {
    var o = { sMs: PK.msAt(s.sDate, s.sTime) };
    if (s.form === "depot") {
      o.days = PK.daysBetween(s.injDate, s.sDate);
      o.hours = o.days == null ? null : o.days * 24;
      return o;
    }
    o.last = PK.lastIntake({ plan: s.plan, lastId: s.lastId, sameDay: s.sameDay, sDate: s.sDate, actual: actualOf(s) });
    o.hours = o.last && o.sMs != null ? (o.sMs - o.last.at) / HOUR : null;
    return o;
  }
  function plannedLastDate(s) { return s.sDate ? (s.sameDay ? s.sDate : PK.addDays(s.sDate, -1)) : ""; }
  function selectedRow(s) { var rows = PK.planRows(s.plan); return rows.find(function (r) { return r.id === s.lastId; }) || rows[rows.length - 1] || null; }

  /* ---------- Legemiddelform og formulering (bare når relevant) ---------- */
  function formChoice(i) {
    var d = drug(), s = S.samples[i], h = "";
    if (d.depot) h += '<div class="field">' + seg("wide", t("form"), [
      { act: "form", v: "tablet", on: s.form === "tablet", html: t("tablet") },
      { act: "form", v: "depot", on: s.form === "depot", html: t("depot") }]) + "</div>";
    if (s.form !== "depot" && d.drc && Object.keys(d.drc).length > 1) {
      var fk = s.formulation || Object.keys(d.drc)[0];
      h += '<div class="field"><span class="lbl">' + t("formulation") + "</span>" + chipsRow(Object.keys(d.drc).map(function (k) { return chip("formulation", k, nm(d.drc[k].label) || k, fk === k); }).join("")) + "</div>";
    }
    return h;
  }

  /* ---------- Behandlingsvarighet ---------- */
  function ssExpected(d, s) {
    if (s.form === "depot") { var dp = depotOf(d, s); return dp && dp.t12d ? [4 * dp.t12d, 5 * dp.t12d] : null; }
    if (d.agnp && d.agnp.ss) return d.agnp.ss;
    return d.t12 ? [4 * d.t12 / 24, 5 * d.t12 / 24] : null;
  }
  function rangeTxt(r) { return r[0] === r[1] ? num(r[0]) : num(r[0]) + "–" + num(r[1]); }
  // Direktevisning ved nylig oppstart/doseendring: antall døgn og trolig status
  function ssLive(d, s) {
    if (s.ssMode !== "recent") return "";
    var ss = ssExpected(d, s), days = PK.daysBetween(s.startDate, s.sDate);
    if (days != null && days < 0) return '<span class="live bad">' + t("err").startDate + "</span>";
    if (days == null) return "";
    var st = ss ? PK.ssStatus(days, ss) : null;
    return '<span class="live ' + (st === "ok" ? "ok" : st ? "warn" : "") + '">' + fill(t("ssDays"), { d: num(days) }) + (st ? " · " + t(st === "ok" ? "ssLiveOk" : st === "maybe" ? "ssLiveMaybe" : "ssLiveNot") : "") + "</span>";
  }
  // Steady state: brukeren tar aktivt stilling (ingen forhåndsvalg)
  function durationFields(i) {
    var d = drug(), s = S.samples[i], ss = ssExpected(d, s);
    var h = '<p class="ss-q">' + t("ssQ") + "</p>" +
      '<p class="hint ss-exp">' + (ss ? fill(t("ssExpD"), { x: dname(d).toLowerCase(), s: rangeTxt(ss) }) : t("ssExpNone")) + "</p>" +
      '<div class="field"><div class="radio-list' + (errs(i).ssMode ? " invalid" : "") + '" role="radiogroup" aria-label="' + esc(t("ssQ")) + '">' +
      ["stable", "recent", "unknown"].map(function (k) {
        var K = k.charAt(0).toUpperCase() + k.slice(1), on = s.ssMode === k;
        var desc = k === "stable" ? (ss ? fill(t("ssStableD"), { n: num(ss[1]) }) : t("ssStableDNoExp")) : t("ss" + K + "D");
        return '<button type="button" class="ropt" role="radio" aria-checked="' + on + '" data-act="ssMode" data-v="' + k + '"><span class="rdot" aria-hidden="true"></span>' +
          '<span class="rtxt"><span class="rl">' + t("ss" + K + "L") + "</span><small>" + esc(desc) + "</small></span></button>";
      }).join("") + "</div>" + errLine(i, "ssMode") + "</div>";
    if (s.ssMode === "recent") h += dateInput(i, "startDate", t("startLbl")) + errLine(i, "startReq") + '<div class="live-row" id="ss' + i + '">' + ssLive(d, s) + "</div>";
    else h += '<div class="live-row" id="ss' + i + '"></div>';
    return h;
  }

  /* ---------- Doseringsplan ---------- */
  function planRowHtml(i, r, many) {
    var d = drug(), E = errs(i);
    return '<div class="plan-row" data-row="' + r.id + '">' +
      doseInput('data-pf="dose" aria-label="' + esc(t("doseLbl")) + '" placeholder="' + t("doseLbl") + '"', r.dose, doseUnit(d), doseSuggestions(d, S.samples[i]), E["dose_" + r.id]) +
      '<input class="input clock' + (E["time_" + r.id] ? " invalid" : "") + '" data-pf="time" type="time" autocomplete="off" aria-label="' + esc(t("clockLbl")) + '" value="' + esc(r.time || "") + '">' +
      (many ? '<button type="button" class="icon-btn sm" data-act="delRow" aria-label="' + esc(t("removeDose")) + '" title="' + esc(t("removeDose")) + '">' + ic("x") + "</button>" : '<span class="del-gap"></span>') +
      "</div>";
  }
  function planEditor(i) {
    var d = drug(), s = S.samples[i], many = s.plan.length > 1;
    return '<div class="plan" id="plan' + i + '">' + s.plan.map(function (r) { return planRowHtml(i, r, many); }).join("") + "</div>" +
      errLine(i, "plan") +
      '<div class="plan-foot"><button type="button" class="link-btn" data-act="addRow">' + ic("plus", "ic sm") + t("addDose") + '</button><span class="daily" id="dd' + i + '">' + dailyTxt(d, s) + "</span></div>" +
      (d.id === "litium" ? '<p class="hint">' + t("litDose") + "</p>" : "") +
      '<div class="rail-wrap" id="rail' + i + '">' + railHtml(d, s) + "</div>";
  }
  function dailyTxt(d, s) { var v = PK.dailyDose(s.plan); return v != null ? t("dailyDose") + " <b>" + esc(dfmt(d, v)) + "</b>" : ""; }
  // Døgnlinje: dosene plassert etter klokkeslett, prøvetidspunktet som gyllen prikk
  function railHtml(d, s) {
    var rows = PK.planRows(s.plan); if (!rows.length) return "";
    var max = Math.max.apply(null, rows.map(function (r) { return r.dose; })), sel = selectedRow(s), h = '<div class="rail" aria-hidden="true"><div class="rail-line"></div>';
    [0, 6, 12, 18, 24].forEach(function (x) { h += '<span class="rail-tick" style="left:' + (x / 24 * 100) + '%">' + pad2(x) + "</span>"; });
    rows.forEach(function (r) {
      var sz = Math.round(8 + 8 * Math.sqrt(r.dose / max));
      h += '<span class="rail-dot' + (sel && r.id === sel.id && !s.actualOn ? " sel" : "") + '" style="left:' + (r.min / 1440 * 100) + "%;width:" + sz + "px;height:" + sz + 'px" title="' + esc(r.time + " · " + dfmt(d, r.dose)) + '"></span>';
    });
    var sc = PK.parseClock(s.sTime);
    if (sc) h += '<span class="rail-sample" style="left:' + (PK.clockMin(sc) / 1440 * 100) + '%" title="' + esc(t("sampleTimeH") + " " + sc) + '"></span>';
    return h + '</div><div class="rail-legend"><span><i class="rl-dose"></i>' + t("railDose") + "</span>" + (sc ? '<span><i class="rl-sample"></i>' + t("railSample") + "</span>" : "") + "</div>";
  }

  /* ---------- Siste dose tatt (faktisk inntak) ---------- */
  function lastOpts(i) {
    var d = drug(), s = S.samples[i], rows = PK.planRows(s.plan), sel = selectedRow(s);
    if (!rows.length) return '<p class="hint">' + t("planFirst") + "</p>";
    return seg("opts", t("lastH"), rows.map(function (r) { return { act: "lastRow", v: r.id, on: sel && r.id === sel.id, html: esc(r.time) + ' <span class="dim">· ' + esc(dfmt(d, r.dose)) + "</span>" }; }));
  }
  function lastBlock(i) {
    var s = S.samples[i], h = '<div class="field"><div id="last' + i + '">' + lastOpts(i) + "</div></div>";
    if (!s.actualOn) {
      h += '<div class="field">' + seg("", t("lastDayLbl"), [
        { act: "sameDay", v: 0, on: !s.sameDay, html: t("dayBefore") },
        { act: "sameDay", v: 1, on: !!s.sameDay, html: t("sameDayL") }]) + "</div>" +
        '<button type="button" class="link-btn quiet" data-act="actual" data-v="1">' + t("otherTime") + "</button>";
    } else {
      h += '<div class="actual-box"><div class="actual-head"><span class="lbl">' + t("actualLbl") + '</span><button type="button" class="link-btn quiet" data-act="actual" data-v="0">' + t("usePlan") + "</button></div>" +
        '<div class="grid pair">' + dateInput(i, "actualDate", t("dateLbl")) + clockInput(i, "actualTime", t("clockLbl")) + "</div>" +
        '<p class="hint">' + t("actualHint") + "</p></div>";
    }
    return h;
  }

  /* ---------- Depot ---------- */
  function depotPlan(i) {
    var d = drug(), s = S.samples[i], pd = depotOf(d, s);
    var h = '<div class="field"><span class="lbl">' + t("depotProduct") + "</span>" + chipsRow(d.depot.map(function (p) { return chip("depotId", p.id, p.name, s.depotId === p.id); }).join("") + chip("depotId", "other", t("depotOther"), s.depotId === "other")) + "</div>";
    h += '<div class="field"><label for="depotDose' + i + '">' + t("depotDose") + "</label>" +
      doseInput('id="depotDose' + i + '" data-f="depotDose"', s.depotDose, "mg", doseSuggestions(d, s), errs(i).depotDose) + "</div>";
    h += '<div class="field"><label for="interval' + i + '">' + t("interval") + '</label><div class="with-unit narrow"><input class="input' + inv(i, "interval") + '" id="interval' + i + '" data-f="interval" inputmode="decimal" autocomplete="off" value="' + esc(fmtInput(s.interval)) + '"><span class="unit">' + t("days") + "</span></div>" +
      (pd && pd.interval ? '<p class="hint">' + fill(t("stdInterval"), { n: num(pd.interval) }) + "</p>" : "") + "</div>";
    return h;
  }
  function injBlock(i) { return '<div class="grid">' + dateInput(i, "injDate", t("injDate")) + "</div>" + errLine(i, "injOrder"); }

  /* ---------- Prøve ---------- */
  function timingHint(d, s) {
    var tm = timing(s);
    if (tm.hours == null || tm.sMs == null && s.form !== "depot") return "";
    if (s.form === "depot") {
      if (!s.sDate || tm.days == null) return "";
      if (tm.days < 0) return '<span class="live bad">' + t("err").injOrder + "</span>";
      var dd = tm.days, iv = s.interval, ok = iv > 0 && dd >= iv - Math.max(2, 0.15 * iv) && dd <= iv + 7;
      return '<span class="live ' + (iv > 0 ? (ok ? "ok" : "bad") : "") + '">' + fill(t(iv > 0 ? (ok ? "thDepotOk" : "thDepotBad") : "thDepot"), { d: num(dd) }) + "</span>";
    }
    var h = tm.hours;
    if (!(h > 0)) return '<span class="live bad">' + t("err").order + "</span>";
    var w = d.ous.window || [12, 24], tol = d.ous.windowTol != null ? d.ous.windowTol : 1, good = windowOk(h, w, tol);
    return '<span class="live ' + (good ? "ok" : "bad") + '">' + fill(t(good ? "thOk" : "thBad"), { h: num(h, 1), w: winTxtL(w) }) + "</span>";
  }
  function sampleTimeFields(i) {
    var d = drug(), s = S.samples[i];
    return '<div class="grid pair">' + dateInput(i, "sDate", t("dateLbl")) + clockInput(i, "sTime", t("clockLbl")) + "</div>" +
      '<div class="live-row" id="th' + i + '">' + timingHint(d, s) + "</div>" + errLine(i, "order");
  }
  function sumLive(d, s) {
    if (d.measure !== "sum") return "";
    var v = qtyValue(d, s, "sum"); if (v == null) return "";
    // Massesum i g-modus (komponentene har ulik molmasse), ellers molar sum
    var shown = gramMode(d) ? qtyAnalytes(d, "sum").reduce(function (a, x) { return a + toDisp(d, x.key, s.values[x.key]); }, 0) : toDisp(d, "sum", v);
    return '<span class="live">' + esc(qtyLabel(d, "sum")) + ": <b>" + (qtyBelowLoq(d, s, "sum") ? "&lt;" : "") + esc(num(shown) + " " + unitLabel(d)) + "</b></span>";
  }
  function concFields(i) {
    var d = drug(), s = S.samples[i];
    var h = '<div class="grid pair">' + d.analytes.map(function (a) {
      var v = s.values[a.key], shown = v != null && !isNaN(v) ? (s.lt[a.key] ? "<" : "") + fmtInput(toDisp(d, a.key, v)) : "";
      return '<div class="field"><label for="v' + i + a.key + '">' + (d.analytes.length > 1 ? esc(aname(a)) : t("measured")) + (a.optional ? ' <span class="opt">(' + t("optional") + ")</span>" : "") + "</label>" +
        '<div class="with-unit conc"><input class="input' + inv(i, "v" + a.key) + '" id="v' + i + a.key + '" data-val="' + a.key + '" inputmode="decimal" autocomplete="off" value="' + esc(shown) + '"><span class="unit">' + unitLabel(d) + "</span></div></div>";
    }).join("") + "</div>";
    return h + '<div class="live-row" id="sum' + i + '">' + sumLive(d, s) + "</div>" + '<p class="hint">' + t("loqHint") + "</p>";
  }
  function unitSeg() {
    var d = drug(); if (!d || baseUnit(d) === "mmol") return "";
    var u = baseUnit(d) === "umol";
    return seg("sm", t("units"), [{ act: "units", v: "mol", on: S.units === "mol", html: u ? "µmol/L" : "nmol/L" }, { act: "units", v: "g", on: S.units === "g", html: u ? "µg/mL" : "ng/mL" }]);
  }

  /* ---------- Tidligere prøve ---------- */
  function planSummary(d, s) {
    if (s.form === "depot") {
      var p = depotOf(d, s);
      return esc((p ? p.name : t("depotOther")) + ", " + (s.depotDose > 0 ? num(s.depotDose) + " mg" : "–") + " / " + (s.interval > 0 ? num(s.interval) + " " + t("days") : "–"));
    }
    var rows = PK.planRows(s.plan);
    if (!rows.length) return '<span class="dim">' + t("planEmpty") + "</span>";
    var fm = d.drc && Object.keys(d.drc).length > 1 ? nm(d.drc[s.formulation || Object.keys(d.drc)[0]].label) : "";
    return esc(planText(d, s)) + ' <span class="dim">(' + esc(dfmt(d, PK.dailyDose(s.plan))) + perDayTxt() + ")" + (fm ? " · " + esc(fm) : "") + "</span>";
  }
  function prevCard(i) {
    var d = drug(), s = S.samples[i];
    var h = '<section class="card prev" data-sample="' + i + '">' + cardHead("prev", t("cPrev"), '<button type="button" class="link-btn quiet" data-act="prevRemove">' + t("removePrev") + "</button>");
    h += '<div class="block">' + subHead("plan", t("planH")) +
      '<div class="summary-row"><div class="summary" id="psum' + i + '">' + planSummary(d, s) + '</div><button type="button" class="btn btn-ghost sm" data-act="editPlan" aria-expanded="' + !!s.editPlan + '">' + (s.editPlan ? t("donePlan") : t("editPlan")) + "</button></div>";
    if (s.editPlan) h += '<div class="plan-edit">' + formChoice(i) + (s.form === "depot" ? depotPlan(i) : planEditor(i)) + "</div>";
    h += "</div>";
    h += '<div class="block">' + subHead("last", s.form === "depot" ? t("lastInj") : t("lastH")) + (s.form === "depot" ? injBlock(i) : lastBlock(i)) + "</div>";
    h += '<div class="block">' + subHead("clock", t("sampleTimeH")) + sampleTimeFields(i) + "</div>";
    h += '<div class="block">' + subHead("conc", t("concH")) + concFields(i) + "</div>";
    h += '<div class="block">' + subHead("duration", t("cDur")) + durationFields(i) + "</div>";
    return h + "</section>";
  }

  /* ---------- Hele skjemaet ---------- */
  function renderForm() {
    portal.innerHTML = "";
    var d = drug(), h = '<div class="hero"><h1>' + t("heroTitle") + "</h1><p>" + t("heroText") + "</p></div>";
    h += '<p class="disclaimer">' + t("disclaimer") + "</p>";
    var rec = recentList();
    h += '<section class="card" data-sample="0">' + cardHead("drug", t("drug")) +
      '<div class="combo" id="combo"><input class="input big' + (S.errors.drug ? " invalid" : "") + '" id="drugInput" role="combobox" aria-expanded="false" aria-controls="drugList" aria-label="' + esc(t("drug")) + '" autocomplete="off" placeholder="' + t("drugPh") + '" value="' + esc(d ? dname(d) : "") + '">' +
      '<ul class="combo-list" id="drugList" role="listbox" hidden></ul></div>' +
      (rec.length ? '<div class="recent"><span>' + t("recent") + "</span>" + rec.map(function (id) { var x = DRUGS.find(function (y) { return y.id === id; }); return '<button type="button" class="chip" data-act="recent" data-id="' + id + '" aria-pressed="' + (S.drugId === id) + '">' + esc(dname(x)) + "</button>"; }).join("") + "</div>" : "") +
      (d ? '<div class="form-choice">' + formChoice(0) + "</div>" : "") + "</section>";
    if (d) {
      var s = S.samples[0];
      h += '<div class="rest">';
      h += '<section class="card" data-sample="0">' + cardHead("dosing", t("cDosing"));
      if (s.form === "depot") h += '<div class="block">' + depotPlan(0) + '</div><div class="block">' + subHead("last", t("lastInj")) + injBlock(0) + "</div>";
      else h += '<div class="block">' + subHead("plan", t("planH")) + planEditor(0) + '</div><div class="block">' + subHead("last", t("lastH")) + lastBlock(0) + "</div>";
      h += "</section>";
      h += '<section class="card" data-sample="0">' + cardHead("sample", t("cSample")) +
        '<div class="block">' + subHead("clock", t("sampleTimeH")) + sampleTimeFields(0) + "</div>" +
        '<div class="block">' + subHead("conc", t("concH"), unitSeg()) + concFields(0) + "</div></section>";
      h += '<section class="card" data-sample="0">' + cardHead("duration", t("cDur")) + durationFields(0) + "</section>";
      if (S.samples.length > 1) h += prevCard(1);
      else h += '<button type="button" class="add-card" data-act="compareAdd">' + ic("plus", "ic sm") + t("compare") + "</button>";
      h += '<div class="actions"><button type="button" class="btn btn-ghost" data-act="reset">' + t("reset") + '</button><button type="button" class="btn btn-primary" data-act="submit">' + t("show") + "</button></div>";
      if (Object.keys(S.errors).length) h += '<p class="err-text right">' + t("req") + "</p>";
      h += "</div>";
    }
    app.innerHTML = h;
    bindCombo();
  }
  function rerenderKeep() { var y = window.scrollY; renderForm(); window.scrollTo(0, y); }

  // Oppdater de små direktevisningene uten å tegne skjemaet på nytt
  function refreshLive() {
    var d = drug(); if (!d || S.view !== "form") return;
    S.samples.forEach(function (s, i) {
      var set = function (id, html) { var el = document.getElementById(id + i); if (el && el.innerHTML !== html) el.innerHTML = html; };
      set("dd", dailyTxt(d, s)); set("rail", railHtml(d, s)); set("last", lastOpts(i));
      set("th", timingHint(d, s)); set("ss", ssLive(d, s)); set("sum", sumLive(d, s));
      if (i > 0) set("psum", planSummary(d, s));
    });
  }

  // Nylig brukte legemidler (lagres bare i denne nettleseren, ingen pasientdata)
  function recentList() { try { var r = JSON.parse(store("tdmRecent") || "[]"); return Array.isArray(r) ? r.filter(function (id) { return DRUGS.some(function (x) { return x.id === id; }); }) : []; } catch (e) { return []; } }
  function pushRecent(id) { var r = recentList().filter(function (x) { return x !== id; }); r.unshift(id); store("tdmRecent", JSON.stringify(r.slice(0, 5))); }
  function chooseDrug(id) {
    var fresh = S.drugId !== id;
    if (fresh) { S.drugId = id; S.samples = [newSample(drug())]; S.errors = {}; S.ack = {}; }
    delete S.errors.drug; pushRecent(id); renderForm();
    if (fresh) {
      var rest = app.querySelector(".rest"); if (rest && !reduceMotion) rest.classList.add("reveal");
      var f = app.querySelector('[data-pf="dose"], #depotDose0'); if (f && window.innerWidth > 700) f.focus({ preventScroll: true });
    }
  }
  function bindCombo() {
    var inp = document.getElementById("drugInput"), list = document.getElementById("drugList");
    var active = -1, items = [];
    function open(filter) {
      var f = (filter || "").toLowerCase().trim(), h = "";
      items = [];
      ["ad", "ap", "ms"].forEach(function (g) {
        var ds = DRUGS.filter(function (x) { return x.group === g && (!f || x.no.toLowerCase().indexOf(f) >= 0 || x.en.toLowerCase().indexOf(f) >= 0); })
          .sort(function (a, b) { return dname(a).localeCompare(dname(b), S.lang); });
        if (!ds.length) return;
        h += '<li class="grp" role="presentation">' + t("groups")[g] + "</li>";
        ds.forEach(function (x) { items.push(x.id); h += '<li class="opt-item" role="option" data-id="' + x.id + '" id="opt-' + x.id + '"><span>' + esc(dname(x)) + reviewBadge(x) + "</span>" + (S.lang === "nb" && x.en !== x.no ? "<small>" + esc(x.en) + "</small>" : "") + "</li>"; });
      });
      list.innerHTML = h || '<li class="empty">' + t("noMatch") + "</li>";
      list.hidden = false; inp.setAttribute("aria-expanded", "true"); active = -1;
    }
    function close() { list.hidden = true; inp.setAttribute("aria-expanded", "false"); }
    function choose(id) { close(); chooseDrug(id); }
    function hl() { [].forEach.call(list.querySelectorAll(".opt-item"), function (el, k) { el.classList.toggle("active", k === active); }); if (active >= 0) { var el = list.querySelectorAll(".opt-item")[active]; el.scrollIntoView({ block: "nearest" }); inp.setAttribute("aria-activedescendant", el.id); } }
    inp.addEventListener("focus", function () { inp.select(); open(""); });
    inp.addEventListener("input", function () { open(inp.value); });
    inp.addEventListener("keydown", function (e) {
      if (list.hidden && (e.key === "ArrowDown" || e.key === "Enter")) { open(inp.value); }
      if (e.key === "ArrowDown") { active = Math.min(items.length - 1, active + 1); hl(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { active = Math.max(0, active - 1); hl(); e.preventDefault(); }
      else if (e.key === "Enter") { e.preventDefault(); if (active >= 0) choose(items[active]); else if (items.length) choose(items[0]); }
      else if (e.key === "Escape") { close(); inp.blur(); }
    });
    list.addEventListener("mousedown", function (e) { var li = e.target.closest(".opt-item"); if (li) { e.preventDefault(); choose(li.dataset.id); } });
    inp.addEventListener("blur", function () { setTimeout(function () { close(); var d = drug(); inp.value = d ? dname(d) : ""; }, 120); });
  }

  /* ---------- Sortering av doseringsrader (med glidende bevegelse) ---------- */
  function sortPlanAnimated(i) {
    var s = S.samples[i], sorted = PK.sortPlan(s.plan);
    if (sorted.every(function (r, k) { return r === s.plan[k]; })) return;
    s.plan = sorted;
    var list = document.getElementById("plan" + i); if (!list) return;
    var els = [].slice.call(list.children), first = new Map();
    els.forEach(function (el) { first.set(el, el.getBoundingClientRect().top); });
    var act = document.activeElement, sel = act && act.selectionStart != null ? [act.selectionStart, act.selectionEnd] : null;
    sorted.forEach(function (r) { var el = list.querySelector('[data-row="' + r.id + '"]'); if (el) list.appendChild(el); });
    if (act && list.contains(act) && document.activeElement !== act) { act.focus({ preventScroll: true }); if (sel) try { act.setSelectionRange(sel[0], sel[1]); } catch (e) {} }
    if (!reduceMotion && list.animate) els.forEach(function (el) {
      var dy = Math.round(first.get(el) - el.getBoundingClientRect().top);
      if (Math.abs(dy) > 1) el.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.75,.25,1)" });
    });
    refreshLive();
  }

  /* ---------- Hendelser ---------- */
  function sampleOf(el) { var c = el.closest("[data-sample]"); return c ? +c.dataset.sample : null; }
  function rowOf(i, el) { var r = el.closest("[data-row]"); return r ? S.samples[i].plan.find(function (x) { return x.id === r.dataset.row; }) : null; }
  function clearErr(i, k) { if (S.errors[i]) delete S.errors[i][k]; }
  app.addEventListener("input", function (e) {
    var el = e.target, i = sampleOf(el); if (i == null || !S.samples[i]) return;
    var s = S.samples[i], d = drug();
    el.classList.remove("invalid");
    if (el.dataset.val) {
      // «<x» betyr under kvantifiseringsgrensen x
      var raw = String(el.value), lt = /^\s*[<≤]/.test(raw), v = parseNum(raw.replace(/^\s*[<≤]\s*/, ""));
      s.values[el.dataset.val] = v == null ? null : fromDisp(d, el.dataset.val, v);
      s.lt[el.dataset.val] = lt && v != null;
      clearErr(i, "v" + el.dataset.val);
    } else if (el.dataset.pf) {
      var r = rowOf(i, el); if (!r) return;
      if (el.dataset.pf === "dose") { r.dose = parseNum(el.value); clearErr(i, "dose_" + r.id); }
      else { r.time = el.value; clearErr(i, "time_" + r.id); }
    } else if (el.dataset.f) {
      var f = el.dataset.f;
      if (f === "depotDose" || f === "interval") {
        s[f] = parseNum(el.value);
      } else s[f] = el.value;
      clearErr(i, f); if (f === "startDate") clearErr(i, "startReq");
    }
    refreshLive();
  });
  app.addEventListener("focusout", function (e) {
    var el = e.target, i = sampleOf(el); if (i == null || !S.samples[i]) return;
    // Sorter når innskrivingen i en rad er ferdig (fokus forlater raden)
    var row = el.closest && el.closest(".plan-row");
    if (row && !(e.relatedTarget && row.contains(e.relatedTarget))) setTimeout(function () { sortPlanAnimated(i); }, 0);
  });
  app.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.id !== "drugInput" && S.view === "form") { e.preventDefault(); e.target.blur(); submit(); }
  });
  app.addEventListener("change", function (e) {
    var el = e.target;
  });
  function focusRow(i, id) { var el = app.querySelector('[data-sample="' + i + '"] [data-row="' + id + '"] input'); if (el) el.focus(); }
  var ACT = {
    form: function (s, b, d) { s.form = b.dataset.v; if (s.form === "depot") pickDepot(d, s, s.depotId || d.depot[0].id); },
    formulation: function (s, b) { s.formulation = b.dataset.v; },
    depotId: function (s, b, d) { pickDepot(d, s, b.dataset.v); },
    addRow: function (s, b, d, i) { var r = newRow(); s.plan.push(r); return function () { focusRow(i, r.id); }; },
    delRow: function (s, b, d, i) { var id = b.closest("[data-row]").dataset.row; s.plan = s.plan.filter(function (r) { return r.id !== id; }); if (!s.plan.length) s.plan.push(newRow()); if (s.lastId === id) s.lastId = null; },
    lastRow: function (s, b) { s.lastId = b.dataset.v; },
    sameDay: function (s, b) { s.sameDay = b.dataset.v === "1"; },
    actual: function (s, b, d, i) {
      s.actualOn = b.dataset.v === "1";
      if (s.actualOn && !s.actualDate) { var r = selectedRow(s); s.actualDate = plannedLastDate(s); s.actualTime = r ? r.time : ""; }
      clearErr(i, "actualDate"); clearErr(i, "actualTime");
      return s.actualOn ? function () { var f = document.getElementById("actualTime" + i); if (f) f.focus(); } : null;
    },
    editPlan: function (s) { s.editPlan = !s.editPlan; },
    ssMode: function (s, b, d, i) {
      s.ssMode = b.dataset.v; clearErr(i, "ssMode");
      return s.ssMode === "recent" && !s.startDate ? function () { var f = document.getElementById("startDate" + i); if (f) f.focus(); } : null;
    },
    prevRemove: function () { S.samples.splice(1); delete S.errors[1]; },
    compareAdd: function () { S.samples.push(copySample(S.samples[0])); return function () { var c = app.querySelector(".card.prev"); if (c) c.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" }); }; }
  };
  function pickDepot(d, s, id) { s.depotId = id; var p = depotOf(d, s); if (p && p.interval) s.interval = p.interval; if (p && p.doses && p.doses.indexOf(s.depotDose) < 0) s.depotDose = null; }
  app.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var act = b.dataset.act, i = sampleOf(b), d = drug();
    if (act === "chip") act = b.dataset.f;
    if (ACT[act]) {
      var after = ACT[act](S.samples[i], b, d, i);
      rerenderKeep(); if (typeof after === "function") after();
      return;
    }
    if (act === "recent") chooseDrug(b.dataset.id);
    else if (act === "units") { S.units = b.dataset.v; savePrefs(); S.view === "form" ? rerenderKeep() : renderResults(); }
    else if (act === "detail") setDetail(!S.detail);
    else if (act === "submit") submit();
    else if (act === "reset") { S.drugId = null; S.samples = [newSample(null)]; S.errors = {}; S.ack = {}; renderForm(); }
    else if (act === "edit") { S.view = "form"; renderForm(); window.scrollTo(0, 0); }
    else if (act === "tile") {
      var grid = b.closest(".tiles"), open = b.getAttribute("aria-expanded") !== "true";
      [].forEach.call(grid.querySelectorAll(".tile"), function (x) { x.setAttribute("aria-expanded", "false"); var pn = document.getElementById(x.getAttribute("aria-controls")); if (pn) pn.hidden = true; });
      if (open) { b.setAttribute("aria-expanded", "true"); placePanel(grid, b); document.getElementById(b.getAttribute("aria-controls")).hidden = false; }
    }
    else if (act === "more") { var box = document.getElementById(b.getAttribute("aria-controls")), open2 = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", open2); if (box) box.hidden = !open2; }
  });

  // Detaljert visning: trekkspillskuff under standardvisningen (åpnes med animasjon)
  function setDetail(open) {
    S.detail = open;
    var dr = app.querySelector(".drawer"); if (!dr) return;
    dr.classList.toggle("open", open);
    dr.querySelector(".drawer-btn").setAttribute("aria-expanded", String(open));
    var body = dr.querySelector(".drawer-in"); if (open) body.removeAttribute("inert"); else body.setAttribute("inert", "");
  }

  /* ---------- Kontroll før resultat ---------- */
  function validateSample(d, s) {
    var E = {}, tm = timing(s);
    if (s.form === "depot") {
      if (!(s.depotDose > 0)) E.depotDose = 1;
      if (!(s.interval > 0)) E.interval = 1;
      if (!PK.validDate(s.injDate)) E.injDate = 1;
      else if (tm.days != null && tm.days < 0) { E.injDate = 1; E.injOrder = 1; }
    } else {
      var filled = s.plan.filter(function (r) { return r.dose != null || (r.time || "").trim(); });
      if (!filled.length) { E.plan = 1; s.plan.forEach(function (r) { E["dose_" + r.id] = E["time_" + r.id] = 1; }); }
      filled.forEach(function (r) {
        if (!(r.dose > 0)) E["dose_" + r.id] = 1;
        if (!PK.parseClock(r.time)) E["time_" + r.id] = 1;
      });
      if (s.actualOn) {
        if (!PK.validDate(s.actualDate)) E.actualDate = 1;
        if (!PK.parseClock(s.actualTime)) E.actualTime = 1;
      }
    }
    if (!PK.validDate(s.sDate)) E.sDate = 1;
    if (!PK.parseClock(s.sTime)) E.sTime = 1;
    if (s.form !== "depot" && tm.hours != null && !(tm.hours > 0)) { E.order = 1; E.sTime = 1; if (s.actualOn) E.actualTime = 1; }
    if (!s.ssMode) E.ssMode = 1;
    else if (s.ssMode === "recent") {
      if (!PK.validDate(s.startDate)) { E.startDate = 1; E.startReq = 1; }
      else { var sd = PK.daysBetween(s.startDate, s.sDate); if (sd != null && sd < 0) E.startDate = 1; }
    }
    d.analytes.forEach(function (a) { var v = s.values[a.key]; if (a.optional) { if (v != null && (isNaN(v) || v < 0)) E["v" + a.key] = 1; } else if (v == null || isNaN(v) || v < 0) E["v" + a.key] = 1; });
    return E;
  }
  function validate() {
    var out = {}, d = drug();
    if (!d) { out.drug = true; return out; }
    S.samples.forEach(function (s, i) { var E = validateSample(d, s); if (Object.keys(E).length) out[i] = E; });
    return out;
  }
  function submit() {
    S.samples.forEach(function (s, i) { if (S.view === "form") s.plan = PK.sortPlan(s.plan); if (i > 0 && Object.keys(validateSample(drug() || {}, s)).some(function (k) { return /^(dose_|time_|plan|depot|interval)/.test(k); })) s.editPlan = true; });
    S.errors = validate();
    if (Object.keys(S.errors).length) { renderForm(); var el = app.querySelector(".invalid"); if (el) el.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" }); return; }
    // Tolkningsgrunnlaget vurderes før resultatet: ubekreftede forbehold gir et bekreftelsesvindu
    var d = drug(), Rs = S.samples.map(function (s) { return evaluate(d, s); });
    // Et avvik som bare gjelder AGNP terapeutisk område, gir ikke vindu alene (standardvisningen viser det som «Kan ikke vurderes»)
    var open = basisIssues(d, Rs).filter(function (x) { return !x.ack; });
    if (open.some(function (x) { return x.areas.some(function (a) { return a !== "trr"; }); })) openBasis(d, open); else showResults();
  }
  function showResults() { S.view = "results"; renderResults(); window.scrollTo(0, 0); }

  // Bekreftelsesvindu (modal) for begrenset tolkningsgrunnlag
  var basisDlg = document.createElement("dialog");
  basisDlg.className = "basis-dlg"; basisDlg.setAttribute("aria-labelledby", "bTitle"); document.body.appendChild(basisDlg);
  function openBasis(d, open) {
    basisDlg._keys = open.map(function (x) { return x.key; });
    basisDlg.innerHTML = basisCard(d, open);
    if (basisDlg.showModal) basisDlg.showModal(); else basisDlg.setAttribute("open", "");
  }
  function closeBasis() { if (basisDlg.close) basisDlg.close(); else basisDlg.removeAttribute("open"); }
  basisDlg.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-act]");
    if (!b) { if (e.target === basisDlg) closeBasis(); return; }
    closeBasis();
    if (b.dataset.act === "ackBasis") { basisDlg._keys.forEach(function (k) { S.ack[k] = true; }); showResults(); }
  });

  /* ------------------------------------------------------------------
     6. RESULTAT
     ------------------------------------------------------------------ */
  function renderResults() {
    portal.innerHTML = "";
    var d = drug();
    if (!d) { S.view = "form"; return renderForm(); }
    var R0 = evaluate(d, S.samples[0]), R1 = S.samples.length > 1 ? evaluate(d, S.samples[1]) : null;
    var q = d.measure;
    var sub = qtyLabel(d, q) + " · " + (S.samples[0].form === "depot" ? num(R0.hours / 24, 1) + " " + t("daysAfterInj") : num(R0.hours, 1) + " " + t("hoursAfter"));
    var h = '<div class="res-title"><div><h1>' + esc(dname(d)) + reviewBadge(d) + '</h1><div class="sub">' + esc(sub) + '</div></div><button type="button" class="btn btn-ghost" data-act="edit">← ' + t("edit") + "</button></div>";

    // Forbeholdene er bekreftet før resultatet vises (se submit); de nevnes over den detaljerte visningen
    h += alertBanners(d, R0) + concCard(d, R0, R1, basisIssues(d, [R0, R1]));

    // Under gjennomgang
    if (d.review && d.review.length) h += '<div class="review-banner"><span class="rv">!</span><div>' + d.review.map(function (x) { return "<p><b>" + t("reviewTitle") + ":</b> " + esc(nm(x)) + "</p>"; }).join("") + "</div></div>";

    // Vurdering (bokser) – ny prøve, med sammenlikning som egen boks
    h += tilesSection(d, R0, 0, R1 ? compareDetails(d, R0, R1) : null);
    if (R1) h += tilesSection(d, R1, 1, null);

    h += sourcesCard(d);
    app.innerHTML = h;
    drawCharts();
  }
  function notesHtml(N) {
    var order = { rev: -1, err: 0, warn: 1, info: 2, ok: 3 };
    return '<ul class="notes">' + N.slice().sort(function (a, b) { return order[a[0]] - order[b[0]]; }).map(function (n) { return '<li class="note ' + n[0] + '">' + (n[0] === "rev" ? '<span class="rv" style="margin:0 2px 0 0">!</span>' : "") + "<span>" + esc(n[1]) + "</span></li>"; }).join("") + "</ul>";
  }
  function kvBlock(d, R, smp) {
    if (R.value == null) return "";
    var q = R.q, h = '<div class="kv" style="margin-bottom:12px">';
    h += '<div class="item"><div class="k">' + t("measuredLbl") + (q === "sum" ? " (" + t("sum") + ")" : "") + '</div><div class="v">' + (R.belowLoq ? "&lt;" : "") + num(toDisp(d, q, R.value)) + " <small>" + unitLabel(d) + "</small></div></div>";
    if (R.cv != null) h += '<div class="item"><div class="k">' + t("margin") + " (±" + num(R.cv, 0) + ' %)</div><div class="v">' + num(toDisp(d, q, R.lo)) + "–" + num(toDisp(d, q, R.hi)) + "</div></div>";
    if (R.hours != null) h += '<div class="item"><div class="k">' + t("sTime") + '</div><div class="v">' + (smp.form === "depot" ? num(R.hours / 24, 1) + " <small>" + t("dayUnit") + "</small>" : num(R.hours, 1) + " <small>" + (S.lang === "en" ? "h" : "t") + "</small>") + "</div></div>";
    return h + "</div>";
  }

  function compareDetails(d, R0, R1) {
    var s0 = S.samples[0], s1 = S.samples[1], q = d.measure, ST = t("st");
    var jres = JONES.compare({ c: R0.value, cv: R0.cv, belowLoq: R0.belowLoq, analyte: R0.q }, { c: R1.value, cv: R1.cv, belowLoq: R1.belowLoq, analyte: R1.q });
    var out = { level: "na", summary: ST.cmpNa };
    var h = variationBlock(d, R0, R1);
    var ms = R0.tm.sMs != null && R1.tm.sMs != null ? R0.tm.sMs - R1.tm.sMs : null;
    h += '<div class="kv">';
    if (ms != null) h += '<div class="item"><div class="k">' + t("cmpDays") + '</div><div class="v">' + num(ms / DAY, 1) + " <small>" + t("dayUnit") + "</small></div></div>";
    var notes = [];
    if (R0.value != null && R1.value != null) {
      var diff = R0.value - R1.value, pct = R1.value > 0 ? diff / R1.value * 100 : null;
      var cls = diff > 0 ? "up" : diff < 0 ? "down" : "";
      h += '<div class="item"><div class="k">' + t("cmpAbs") + '</div><div class="v ' + cls + '">' + (diff > 0 ? "+" : "") + num(toDisp(d, q, diff)) + " <small>" + unitLabel(d) + "</small></div></div>";
      if (pct != null) h += '<div class="item"><div class="k">' + t("cmpPct") + '</div><div class="v ' + cls + '">' + (pct > 0 ? "+" : "") + num(pct, 0) + " %</div></div>";
      // Farmakokinetisk tolkning (konsentrasjon/dose) bare når begge prøvene har fullt tolkningsgrunnlag;
      // den rent analytiske vurderingen (målevariasjon) vises uansett.
      var pk = R0.basis.pkOk && R1.basis.pkOk;
      if (R0.daily > 0 && R1.daily > 0 && s0.form === s1.form) {
        var cd0 = R0.value / R0.daily, cd1 = R1.value / R1.daily, cdp = (cd0 - cd1) / cd1 * 100;
        h += '<div class="item"><div class="k">' + t("cmpCd") + '</div><div class="v ' + (!pk ? "" : cdp > 0 ? "up" : cdp < 0 ? "down" : "") + '">' + (cdp > 0 ? "+" : "") + num(cdp, 0) + " %</div></div>";
      }
      if (!pk) notes.push(["info", fill(t("cmpPkNa"), { why: [R0, R1].map(function (R, i) { return R.basis.pkOk ? "" : smpTag(i) + ": " + whyTxt(R.basis, "ref"); }).filter(Boolean).join(". ") })]);
      else if (R0.daily > 0 && R1.daily > 0 && s0.form === s1.form) {
        if (Math.abs(R0.daily - R1.daily) > 1e-9) {
          var exp = R1.value * R0.daily / R1.daily;
          h += '<div class="item"><div class="k">' + t("cmpExpected") + '</div><div class="v">' + num(toDisp(d, q, exp)) + " <small>" + unitLabel(d) + "</small></div></div>";
        }
        if (Math.abs(cdp) > 20) notes.push(["warn", t("cmpCdNote")]);
        out.cdp = cdp;
      }
      var pTxt = pct != null ? (pct > 0 ? "+" : "") + num(pct, 0) + " %" : "";
      if (out.cdp != null) { out.level = Math.abs(out.cdp) > 20 ? "warn" : "ok"; out.summary = fill(out.level === "ok" ? ST.cmpOk : ST.cmpWarn, { p: pTxt }); }
      else if (jres.status === JONES.LARGER) { out.level = "warn"; out.summary = fill(ST.cmpLarger, { p: pTxt }); }
      else if (jres.status === JONES.WITHIN) { out.level = "ok"; out.summary = fill(ST.cmpWithin, { p: pTxt }); }
      var dd = function (s, R) { return doseTxt(d, s, R); };
      var hasDoseNote = false;
      if (R0.dose && R1.dose && R0.dose.length && R1.dose.length && !R0.basis.limited.dose && !R1.basis.limited.dose) { hasDoseNote = true;
        var dz = function (R) { return R.dose.map(function (x) { return rfmt(d, x.of, x.lo, x.hi) + (x.of !== q ? " (" + qtyLabel(d, x.of) + ")" : ""); }).join(", "); };
        notes.push(["info", fill(t("cmpDoseOus"), { a: dd(s0, R0) + ": " + dz(R0), b: dd(s1, R1) + ": " + dz(R1) })]);
      }
      var drrOk = function (R) { return R.drr && !R.drr.why && !R.basis.limited.drr; };
      if (drrOk(R0) && drrOk(R1))
        notes.push(["info", fill(t("cmpDiffDrr"), { a: dd(s0, R0) + ": " + rfmt(d, R0.drr.of, R0.drr.lo, R0.drr.hi), b: dd(s1, R1) + ": " + rfmt(d, R1.drr.of, R1.drr.lo, R1.drr.hi) })]);
      else if (!hasDoseNote) notes.push(["info", fill(t("cmpDosesOus"), { a: dd(s0, R0), b: dd(s1, R1) })]);
    }
    h += "</div>";
    if (notes.length) h += '<div style="margin-top:12px">' + notesHtml(notes) + "</div>";
    out.html = h;
    return out;
  }

  /* ---------- Vurderingsbokser ---------- */
  var TILE_ICON = {
    time: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    ref: '<path d="M9 3h6M10 3v12.5a2 2 0 0 0 4 0V3"/><path d="M10 10h4"/>',
    dose: '<rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.6 8.6l4.8 6.8"/>',
    tox: '<path d="M12 4l9 15.5H3z"/><path d="M12 10v4.5"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>',
    ss: '<path d="M7 3.5h10M7 20.5h10M8 3.5c0 4.5 8 4.5 8 8.5s-8 4-8 8.5M16 3.5c0 4.5-8 4.5-8 8.5s8 4 8 8.5"/>',
    mpr: '<circle cx="7" cy="12" r="3"/><circle cx="17" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="M9.7 10.7l5.1-2.6M9.7 13.3l5.1 2.6"/>',
    cmp: '<path d="M4 17l5-5 4 3 7-8"/><path d="M15 7h5v5"/>'
  };
  var LVL_RANK = { err: 3, warn: 2, ok: 1, info: 0 };
  function tileLevel(notes) {
    var best = null;
    notes.forEach(function (n) { if (best == null || LVL_RANK[n[0]] > LVL_RANK[best]) best = n[0]; });
    return best === "err" ? "red" : best === "warn" ? "yellow" : best === "ok" ? "green" : "grey";
  }
  function buildTiles(d, R, smp, cmp) {
    var ST = t("st"), q = R.q, tiles = [];
    var by = function (c) { return R.notes.filter(function (n) { return n[2] === c; }); };
    var hTxt = smp.form === "depot" ? num(R.hours / 24, 1) + " " + t("dayUnit") : num(R.hours, 1) + (S.lang === "en" ? " h" : " t");
    // Prøvetidspunkt
    var tn = by("time"), tl = tileLevel(tn);
    tiles.push({ k: "time", lvl: tl, sum: fill(tl === "red" ? ST.timeBad : tl === "yellow" ? ST.timeAgnp : ST.timeOk, { h: hTxt }), notes: tn });
    // Referanseområde
    // Referanseområde: OUS og AGNP vurderes hver for seg ut fra felles tolkningsgrunnlag
    var L = R.basis.limited, rn = by("ref"), rl = R.value == null ? "grey" : tileLevel(rn), rs = "–", rLim = false;
    if (R.value != null) {
      if (!L.ref) rs = R.refCls === "above" ? fill(ST.refAbove, { r: R.refTxt }) : R.refCls === "below" ? fill(ST.refBelow, { r: R.refTxt }) :
        rl === "yellow" ? fill(ST.refNear, { r: R.refTxt }) : fill(ST.refIn, { r: R.refTxt });
      else if (R.trrCls) rs = fill(R.trrCls === "aboveTrr" ? ST.trrAbove : R.trrCls === "belowTrr" ? ST.trrBelow : ST.trrIn, { r: R.trrTxt });
      else { rs = ST.limited; rLim = true; }
    }
    tiles.push({ k: "ref", lvl: rl, sum: rs, notes: rn, kv: true, limited: rLim });
    // Dose
    var dn = by("dose"), dl = tileLevel(dn), sh = shownAreas(d, R), dLim = dl === "grey" && ((sh.dose && L.dose) || (sh.drr && L.drr) || (R.drr && !R.drr.why && L.drr));
    var ds = dl === "grey" ? (dLim ? ST.limited : ST.doseNa) : R.doseCls === "aboveDose" ? ST.doseAbove : R.doseCls === "belowDose" ? ST.doseBelow : dl === "yellow" ? ST.doseAgnp : ST.doseOk;
    tiles.push({ k: "dose", lvl: dl, sum: ds, notes: dn, limited: dLim });
    // Toksisitet
    // Toksisitet: uavhengig av tolkningsgrunnlaget. Ingen overskridelse vises nøytralt (utelukker ikke toksisitet).
    var xn = by("tox").concat([["info", t("toxCaveat"), "tox"]]), xt = tileLevel(xn);
    var xl = R.value == null ? "grey" : R.toxCls === "tox" ? "red" : R.toxCls === "ringe" ? "yellow" : xt === "red" || xt === "yellow" ? xt : "grey";
    var xs = R.toxCls === "tox" ? ST.toxTox : R.toxCls === "ringe" ? ST.toxRinge : xl === "red" || xl === "yellow" ? ST.toxLimit : R.toxCls === "none" && !(d.agnp && d.agnp.alert != null) ? ST.toxNone : ST.toxNoHit;
    tiles.push({ k: "tox", lvl: xl, sum: xs, notes: xn, toxInfo: true });
    // Steady state
    var sn = by("ss"), sl = tileLevel(sn);
    var ssSum = R.ssCls === "ok" ? ST.ssOk : R.ssCls === "maybe" ? ST.ssMaybe : R.ssCls === "not" ? ST.ssNot : ST.ssNa;
    tiles.push({ k: "ss", lvl: sl, sum: ssSum, notes: sn });
    // Metabolitt/morstoff
    if (d.mpr) {
      var mn = by("mpr"), ml = tileLevel(mn);
      var mLim = R.mpr != null && L.mpr;
      tiles.push({ k: "mpr", lvl: ml, sum: R.mpr != null ? fill(mLim ? ST.mprLimited : ml === "yellow" ? ST.mprOut : ST.mprOk, { v: num(R.mpr, 2) }) : ST.mprNa, notes: mn, limited: mLim });
    }
    // Endring fra forrige prøve
    if (cmp) tiles.push({ k: "cmp", lvl: cmp.level === "warn" ? "yellow" : cmp.level === "ok" ? "green" : "grey", sum: cmp.summary, html: cmp.html });
    return tiles;
  }
  function tileSvg(k) { return '<svg class="tile-ic" viewBox="0 0 24 24" aria-hidden="true">' + TILE_ICON[k] + "</svg>"; }
  function tilesSection(d, R, i, cmp) {
    var smp = S.samples[i], tiles = buildTiles(d, R, smp, cmp), TT = t("tiles");
    var bad = tiles.filter(function (x) { return x.lvl === "red" || x.lvl === "yellow"; });
    var toxRed = tiles.some(function (x) { return x.k === "tox" && x.lvl === "red"; });
    var anyRed = tiles.some(function (x) { return x.lvl === "red"; });
    var lim = tiles.some(function (x) { return x.limited; });
    var sumCls = toxRed ? "red" : lim ? "grey" : anyRed ? "red" : bad.length ? "yellow" : "green";
    var sumTxt = toxRed ? t("sumTox") : lim ? t("sumLimited") : bad.length ? fill(bad.length === 1 ? t("sumSome") : t("sumSomeP"), { n: bad.length }) : t("sumAll");
    var h = '<section class="card assess"><div class="card-head"><h2>' + (i === 0 ? t("assessNew") + (S.samples.length > 1 ? ' <span class="tag">' + t("legNew") + "</span>" : "") : t("assessPrev")) + "</h2></div>";
    h += '<div class="sumline ' + sumCls + '"><span class="dot"></span><b>' + esc(sumTxt) + "</b>" + (R.value != null ? '<span class="sumval">' + (R.belowLoq ? "&lt;" : "") + esc(cfmt(d, R.q, R.value)) + "</span>" : "") + "</div>";
    h += '<div class="tiles" data-tiles="' + i + '">';
    tiles.forEach(function (x, j) {
      h += '<button type="button" class="tile ' + x.lvl + '" data-act="tile" data-i="' + i + '" data-j="' + j + '" aria-expanded="false" aria-controls="tp' + i + "-" + j + '" style="order:' + (j * 2) + '">' +
        tileSvg(x.k) + '<span class="tile-t">' + esc(TT[x.k]) + '</span><span class="tile-s">' + esc(x.sum) + "</span></button>";
    });
    tiles.forEach(function (x, j) {
      var body = x.html || ((x.kv ? kvBlock(d, R, smp) : "") + (x.notes && x.notes.length ? notesHtml(x.notes) : '<p class="muted-p">' + esc(x.sum) + "</p>"));
      h += '<div class="tile-panel ' + x.lvl + '" id="tp' + i + "-" + j + '" hidden>' + body + "</div>";
    });
    h += '</div><p class="tap-hint">' + t("tapHint") + "</p></section>";
    return h;
  }
  function placePanel(grid, btn) {
    var tiles = grid.querySelectorAll(".tile"), j = +btn.dataset.j;
    var cols = getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
    var rowEnd = Math.min(tiles.length - 1, Math.ceil((j + 1) / cols) * cols - 1);
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (panel) panel.style.order = rowEnd * 2 + 1;
  }

  // Analytisk variasjon mellom to prøver (Jones-metoden): én kort konklusjon,
  // beregning og forbehold bak informasjonssymbolet.
  var MV_ICON = {
    larger: '<path d="M12 7v6"/><circle cx="12" cy="16.5" r=".6" fill="currentColor"/>',
    within: '<path d="M8 10h8M8 14h8"/>',
    na: '<path d="M8 12h8"/>'
  };
  function variationBlock(d, R0, R1) {
    var q = d.measure, M = t("mv");
    var m = function (R) { return { c: R.value, cv: R.cv, belowLoq: R.belowLoq, analyte: R.q }; };
    var res = JONES.compare(m(R0), m(R1));
    var more = [];
    if (res.status === JONES.NA) more.push(M.reasons[res.reason] || M.reasons.missing);
    else {
      more.push(fill(M.calc, { a: cfmt(d, q, R0.value), b: cfmt(d, q, R1.value), cva: num(R0.cv, 1), cvb: num(R1.cv, 1), d: cfmt(d, q, res.diff), cd: cfmt(d, q, res.cd) }));
      more.push(M.method);
      if (q === "sum") more.push(M.sum);
      more.push(fill(M.cvSrc, { low: num(DATA.cv.low), high: num(DATA.cv.high) }));
    }
    more.push(M.only);
    var ref = '<a href="https://doi.org/10.1258/acb.2009.009083" target="_blank" rel="noopener">Jones GRD. Ann Clin Biochem 2009;46:517–519</a>';
    return '<div class="mv ' + res.status + '"><svg class="mv-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/>' + MV_ICON[res.status] + "</svg>" +
      '<p class="mv-txt">' + M[res.status] + "</p>" +
      '<button type="button" class="mv-btn" data-act="more" aria-expanded="false" aria-controls="mvMore" aria-label="' + esc(M.info) + '" title="' + esc(M.info) + '">i</button></div>' +
      '<div class="mv-more" id="mvMore" hidden>' + more.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + "<p>" + ref + "</p></div>";
  }

  function sourcesCard(d) {
    var q = d.measure, O = d.ous, A = d.agnp;
    var row = function (src, k, v) { return v == null || v === "" ? "" : "<tr><th>" + (src ? '<span class="badge-src ' + src + '">' + (src === "ous" ? "OUS" : "AGNP") + "</span>" : "") + esc(k) + "</th><td>" + esc(v) + "</td></tr>"; };
    var h = '<details class="card"><summary>' + t("sources") + " " + esc(dname(d)) + '</summary><table class="src-table">';
    h += row("ous", t("sRef") + (q === "sum" ? " (" + qtyLabel(d, q) + ")" : ""), rfmt(d, q, ousToN(d, O.ref[0]), ousToN(d, O.ref[1])));
    h += row("ous", t("sWin"), winTxtL(O.window || [12, 24]) + (O.windowTol != null ? " (± " + num(O.windowTol, 1) + ")" : ""));
    if (O.dose) h += row("ous", t("sDose"), num(O.dose[0]) + "–" + num(O.dose[1]) + " " + doseUnit(d));
    if (O.doseSpc) h += row(null, t("sDoseSpc"), num(O.doseSpc[0]) + "–" + num(O.doseSpc[1]) + " " + doseUnit(d));
    (d.review || []).forEach(function (x) { h += row(null, t("reviewLbl"), nm(x)); });
    if (d.doseTab) h += row("ous", t("sDoseTab"), fill(t("sDoseTabV"), { a: num(d.doseTab.doses[0]), b: num(d.doseTab.doses[d.doseTab.doses.length - 1]), src: d.doseTab.src === "Reis2009" ? "Reis et al. 2009" : "Jönsson et al. 2019" }));
    if (O.ringe != null) h += row("ous", t("sRinge"), cfmt(d, q, ousToN(d, O.ringe)));
    if (O.tox != null) h += row("ous", t("sTox"), cfmt(d, q, ousToN(d, O.tox)));
    if (O.fatal != null) h += row("ous", t("sFatal"), cfmt(d, q, ousToN(d, O.fatal)));
    h += row("ous", t("sCv"), d.analytes[0].qcm != null ? "≤ " + DATA.cv.low + " % / ≤ " + DATA.cv.high + " %" : "–");
    if (A) {
      h += row("agnp", t("sTrr") + " (" + qtyLabel(d, A.of) + ")", rfmt(d, A.of, agnpToN(d, A.of, A.trr[0]), agnpToN(d, A.of, A.trr[1])) + (A.revised ? " – " + t("revised") : ""));
      h += row("agnp", t("sTime"), winTxtL(A.time));
      h += row("agnp", t("sSs"), (A.ss[0] === A.ss[1] ? num(A.ss[0]) : num(A.ss[0]) + "–" + num(A.ss[1])) + " " + t("dayUnit"));
      h += row("agnp", t("sAlert"), cfmt(d, A.of, agnpToN(d, A.of, A.alert)));
      h += row("agnp", t("sLevel"), t("levels")[A.level]);
      h += row("agnp", t("sBasis"), A.basis.map(function (b) { return t("basis")[b]; }).join(", ") + ". " + nm(A.note));
    }
    if (d.mpr) h += row("agnp", t("sMpr"), num(d.mpr.range[0], 2) + "–" + num(d.mpr.range[1], 2) + (d.mpr.rangeDepot ? " (depot " + num(d.mpr.rangeDepot[0], 1) + "–" + num(d.mpr.rangeDepot[1], 1) + ")" : ""));
    h += row("agnp", t("sDrc"), d.drc ? t("drcAvail") : (nm(d.drcNote) || t("drcNa")));
    return h + "</table></details>";
  }

  /* ------------------------------------------------------------------
     7. KONSENTRASJONSGRAF (SVG)
     Én intervallgraf per størrelse (sum, morstoff, metabolitt) med lineær akse.
     Øverst prøvemarkører, så referanse-/terapeutisk område, så doseavhengige
     områder gruppert per prøve. Grenser vises som smale markører.
     ------------------------------------------------------------------ */
  var CH = { lane: 36, limLane: 28, limPill: 22, bar: 12, gap: 14, padR: 16, row: 42, pill: 18 };
  var chartState = null, chartUid = 0, measureCtx = null, chartFont = "";
  function niceStep(range, target) {
    var raw = range / target, mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag;
    return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag;
  }
  function textW(s, px, wt) {
    if (!measureCtx) measureCtx = document.createElement("canvas").getContext("2d");
    measureCtx.font = (wt || 400) + " " + px + "px " + chartFont;
    return measureCtx.measureText(String(s)).width;
  }
  function smpTag(i) { return i === 0 ? t("legNew") : t("legPrev"); }
  function cap1(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  function glyph(i) {
    return '<svg class="glyph" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="' + (i === 0 ? 5 : 4.4) + '" class="' + (i === 0 ? "mk-fill" : "mk-hollow") + '"/></svg>';
  }
  // Målt verdi for en størrelse i hver prøve, med analytisk variasjon
  function sampleMarks(d, q) {
    return S.samples.map(function (s, i) {
      var v = qtyValue(d, s, q); if (v == null) return { i: i, v: null };
      var cv = qtyCv(d, s, q), f = cv != null ? cv / 100 : 0;
      return { i: i, v: v, cv: cv, lo: v * (1 - f), hi: v * (1 + f), loq: qtyBelowLoq(d, s, q) };
    });
  }
  function doseTabOf(d) { var tb = d.doseTab.tabs, m = tb.filter(function (x) { return x.of === d.measure; }); return (m[0] || tb[0]).of; }
  var LIM_SEV = { ringe: "tox", tox: "tox", ringetox: "tox", fatal: "tox", alert: "alert" };

  // Hva som skal tegnes: grupper (én per størrelse) med rader og grenser
  function chartModel(d, Rs) {
    var q = d.measure, O = d.ous, A = d.agnp, list = [], by = {};
    var caps = Rs.map(function (R, i) { return doseTxt(d, S.samples[i], R); });
    function G(of) {
      if (!by[of]) { by[of] = { q: of, top: [], blocks: Rs.map(function () { return []; }), caps: caps, limits: [], marks: sampleMarks(d, of) }; list.push(by[of]); }
      return by[of];
    }
    // Prøver der området ikke er direkte anvendelig (felles tolkningsgrunnlag)
    function badList(area) { var b = []; Rs.forEach(function (R, i) { if (R.basis.limited[area]) b.push(i); }); return b; }
    G(q);
    var ref = [ousToN(d, O.ref[0]), ousToN(d, O.ref[1])];
    G(q).top.push({ kind: "ref", src: "ous", tone: "teal", name: t("rowRef"), lg: "lgRef", shared: true, lo: ref[0], hi: ref[1], bad: badList("ref"), area: "ref",
      tip: esc(rfmt(d, q, ref[0], ref[1])) + '<br><span class="muted">' + t("tipRefBody") + " " + t("sWin") + ": " + esc(winTxtL(O.window || [12, 24])) + (O.dose ? ". " + t("sDose") + ": " + O.dose[0] + "–" + O.dose[1] + " " + doseUnit(d) : "") + "</span>" });
    if (A && A.trr) {
      var tl = agnpToN(d, A.of, A.trr[0]), th = agnpToN(d, A.of, A.trr[1]);
      G(A.of).top.push({ kind: "trr", src: "agnp", tone: "teal", name: t("rowTrr"), lg: "lgTrr", shared: true, lo: tl, hi: th, bad: badList("trr"), area: "trr",
        tip: esc(rfmt(d, A.of, tl, th)) +
          "<br>" + t("tipLevel") + ": " + t("levels")[A.level] + "<br>" + t("tipBasis") + ": " + esc(A.basis.map(function (b) { return t("basis")[b]; }).join(", ")) +
          '<br><span class="muted">' + esc(nm(A.note)) + "</span>" + (A.time ? "<br>" + t("sTime") + ": " + esc(winTxtL(A.time)) : "") });
    }
    Rs.forEach(function (R, i) {
      var sm = S.samples[i], dtxt = caps[i];
      if (d.doseTab) {
        if (R.dose && R.dose.length) R.dose.forEach(function (x) {
          G(x.of).blocks[i].push({ kind: "dose", src: "ous", tone: "slate", name: t("rowDose"), lo: x.lo, hi: x.hi, med: x.med, bad: R.basis.limited.dose ? [i] : [], area: "dose",
            tip: esc(dtxt) + (x.interp ? " (" + esc(x.interp) + ")" : "") + (x.of !== q ? " – " + esc(qtyLabel(d, x.of)) : "") +
              "<br>" + esc(rfmt(d, x.of, x.lo, x.hi)) + ", median " + esc(cfmt(d, x.of, x.med)) + (x.n ? " (n = " + x.n + ")" : "") +
              '<br><span class="muted">' + esc(fill(t("doseTipBody"), { src: d.doseTab.src === "Reis2009" ? "Reis et al. 2009" : "Jönsson et al. 2019" })) + "</span>" });
        });
        else G(doseTabOf(d)).blocks[i].push({ kind: "dose", src: "ous", tone: "slate", name: t("rowDose"), na: R.doseWhy || "" });
      }
      if (d.drc) {
        if (R.drr && !R.drr.why) G(R.drr.of).blocks[i].push({ kind: "drr", src: "agnp", tone: "slate", name: t("rowDrr"), lo: R.drr.lo, hi: R.drr.hi, bad: R.basis.limited.drr ? [i] : [], area: "drr",
          tip: esc(rfmt(d, R.drr.of, R.drr.lo, R.drr.hi)) + "<br>" + esc(planText(d, sm)) + (R.drr.extrap ? '<br><span class="muted">' + esc(t("drrExtrap")) + "</span>" : "") });
        else G((drcSet(d, sm) || {}).of || q).blocks[i].push({ kind: "drr", src: "agnp", tone: "slate", name: t("rowDrr"), na: R.drr ? R.drr.why : "" });
      }
    });
    // Grenser: OUS gjelder den målte størrelsen, AGNP varslingsgrense gjelder AGNP-størrelsen
    var ringe = ousToN(d, O.ringe), tox = ousToN(d, O.tox), fatal = ousToN(d, O.fatal), lims = [];
    if (ringe != null && tox != null && Math.abs(ringe - tox) < 1e-9) lims.push({ k: "ringetox", n: tox });
    else { if (ringe != null) lims.push({ k: "ringe", n: ringe }); if (tox != null) lims.push({ k: "tox", n: tox }); }
    if (fatal != null && !(tox != null && Math.abs(fatal - tox) < 1e-9)) lims.push({ k: "fatal", n: fatal, dash: true });
    lims.forEach(function (L) { G(q).limits.push(L); });
    if (A && A.alert != null) G(A.of).limits.push({ k: "alert", n: agnpToN(d, A.of, A.alert), dash: true });
    var LT = t("lim");
    list.forEach(function (g) {
      g.limits.forEach(function (L) {
        L.sev = LIM_SEV[L.k];
        L.hit = g.marks.filter(function (m) { return m.v != null && m.v >= L.n; }).map(function (m) { return m.i; });
        L.label = LT[L.k];
        L.tip = "<b>" + esc(L.label) + "</b>" + (L.k === "fatal" ? "≈ " : "≥ ") + esc(cfmt(d, g.q, L.n)) +
          '<br><span class="muted">' + esc(t("limNote")[L.k]) + (L.k === "alert" ? " " + t("tipLevel") + ": " + t("levels")[A.level] + "." : "") + "</span>";
      });
    });
    // Samme døgndose i begge prøvene: forventet område vises én gang, felles for begge
    if (Rs.length > 1 && caps[0] === caps[1]) list.forEach(function (g) {
      var a = g.blocks[0], b = g.blocks[1];
      if (a.length !== b.length || !a.every(function (r, k) { var o = b[k]; return o.kind === r.kind && o.lo === r.lo && o.hi === r.hi && o.med === r.med && o.na === r.na; })) return;
      a.forEach(function (r, k) { r.shared = true; if (r.bad) r.bad = r.bad.concat(b[k].bad); });
      g.blocks[1] = [];
    });
    var ai = {}; d.analytes.forEach(function (a, k) { ai[a.key] = k; });
    list.sort(function (a, b) { return (a.q === q ? -1 : ai[a.q]) - (b.q === q ? -1 : ai[b.q]); });
    return list;
  }

  // «?»-symbolet tegnes som vektorfigur, så det er midtstilt i alle zoomnivåer
  var QSVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle class="q-o" cx="8" cy="8" r="7.3"/><path class="q-m" d="M5.9 6.1C5.9 4.9 6.9 4.1 8 4.1S10.1 4.9 10.1 6C10.1 7.4 8 7.6 8 9.2"/><circle class="q-d" cx="8" cy="11.6" r=".95"/></svg>';
  // Grensepiller: varseltrekant foran navnet
  var LIM_IC = {
    warn: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.9 15 14H1z" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 6.2v3.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="11.8" r=".95" fill="currentColor"/></svg>',
    more: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3.5 2 6.5 5l-3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  var lpillMeasure = null;
  function lpillW(html) {
    if (!lpillMeasure) { lpillMeasure = document.createElement("div"); lpillMeasure.className = "lpill-measure"; lpillMeasure.setAttribute("aria-hidden", "true"); document.body.appendChild(lpillMeasure); }
    lpillMeasure.innerHTML = html; return lpillMeasure.firstChild.getBoundingClientRect().width;
  }

  // Målt verdi (stor øverst, mindre over hver tilleggsgraf)
  function valueBlock(d, g, big) {
    var cmp = S.samples.length > 1, u = unitLabel(d);
    return '<div class="cvals' + (big ? " big" : "") + '">' + g.marks.map(function (m) {
      var key = cmp ? glyph(m.i) + "<span>" + esc(smpTag(m.i)) + "</span>" : "<span>" + esc(big ? t("measured") : t("measuredLbl")) + "</span>";
      if (m.v == null) return '<div class="cval"><div class="cval-k">' + key + '</div><div class="cval-v muted">' + t("notMeasured") + "</div></div>";
      var meta = m.loq ? t("loqShort") : m.cv != null ? fill(t("cvRange"), { cv: num(m.cv, 0), lo: num(toDisp(d, g.q, m.lo)), hi: num(toDisp(d, g.q, m.hi)) }) : t("cvNa");
      return '<div class="cval"><div class="cval-k">' + key + '</div><div class="cval-v"><span class="n">' + (m.loq ? "&lt;&#8202;" : "") + num(toDisp(d, g.q, m.v)) + '</span><span class="u">' + u + '</span></div><div class="cval-m">' + esc(meta) + "</div></div>";
    }).join("") + "</div>";
  }

  // Konsentrasjonskortet: standardvisning (tabell og figur) og detaljert visning i en trekkspillskuff.
  function concCard(d, R0, R1, iss) {
    var Rs = [R0, R1].filter(Boolean), groups = chartModel(d, Rs), multi = groups.length > 1;
    chartState = { d: d, groups: groups, Rs: Rs };
    var h = '<section class="card conc">' + cardHead("conc", t("timeline"), '<div class="head-tools">' + unitSeg() + "</div>");
    h += stdTable(d, Rs) + '<div class="std-fig" role="img"></div>';
    var det = iss.length ? basisBanner(d, iss) : "";
    groups.forEach(function (g, k) {
      det += '<figure class="chart' + (k ? " sub" : "") + '">';
      if (multi) det += '<figcaption class="chart-h">' + esc(k === 0 ? qtyLabel(d, g.q) : fill(t("chartOf"), { x: qtyLabel(d, g.q) })) + "</figcaption>";
      det += valueBlock(d, g, k === 0) + '<div class="timeline-wrap" data-g="' + k + '"></div><p class="offscale" data-g="' + k + '" hidden></p></figure>';
    });
    h += '<div class="drawer' + (S.detail ? " open" : "") + '"><button type="button" class="drawer-btn" data-act="detail" aria-expanded="' + S.detail + '" aria-controls="detailBody">' +
      "<span><b>" + t("dtTitle") + "</b><small>" + t("dtSub") + "</small></span>" + ic("chev", "ic chev") + "</button>" +
      '<div class="drawer-body" id="detailBody"><div class="drawer-in"' + (S.detail ? "" : " inert") + ">" + det + "</div></div></div>";
    return h + "</section>";
  }

  /* ---------- Standardvisning ---------- */
  // Status for én sammenligning: gyldig (innenfor/over/under) eller ikke vurderbar med grunn
  var ST_IC = {
    ok: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    na: '<path d="M6 12h12"/>',
    warn: '<path d="M12 4.5 20.5 19H3.5z" stroke-width="2"/><path d="M12 10v3.6"/><circle cx="12" cy="16.4" r=".6" fill="currentColor"/>',
    wait: '<path d="M7 4h10M7 20h10M8 4c0 4 8 6 8 8s-8 4-8 8M16 4c0 4-8 6-8 8"/>',
    q: '<path d="M9.2 9a2.9 2.9 0 1 1 3.9 2.7c-.7.3-1.1.9-1.1 1.6v.7"/><circle cx="12" cy="17.2" r=".9" fill="currentColor" stroke="none"/>'
  };
  function stCell(tone, icon, label, why, col) {
    return '<div class="st-cell ' + tone + '" role="cell" data-k="' + esc(col) + '"><span class="st-ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + ST_IC[icon] + "</svg></span><span class=\"st-t\">" + esc(label) + (why ? "<small>" + esc(why) + "</small>" : "") + "</span></div>";
  }
  function rangeCell(R, area, v, loq, lo, hi, col, of) {
    var SD = t("sd"), note = of || "";
    if (v == null) return stCell("na", "na", SD.noVal, "", col);
    if (R.basis.limited[area]) {
      var why = {}; R.basis.issues.forEach(function (x) { if (x.areas.indexOf(area) >= 0) why[/^ss/.test(x.k) ? "ss" : "time"] = 1; });
      return stCell("na", "na", SD.na, Object.keys(why).map(function (k) { return SD.why[k]; }).join(t("wAnd")), col);
    }
    if (v < lo || (loq && v <= lo)) return stCell("warn", "down", SD.under, note, col);
    if (v > hi) return stCell("warn", "up", SD.over, note, col);
    return stCell("ok", "ok", SD.inside, note, col);
  }
  // OUS-grensene for toksisitet: varslingsgrense, og fra hvilket nivå konsentrasjonen kan være toksisk
  // (eget toksisk område når det skiller seg fra varslingsgrensen, eller rapportert alvorlig/dødelig forgiftning)
  function toxLimits(d) {
    var O = d.ous, ringe = O.ringe != null ? O.ringe : O.tox, tox = O.tox != null && O.tox !== ringe ? O.tox : null;
    var may = [tox, O.fatal].filter(function (x) { return x != null; });
    return ringe == null && !may.length ? null : { ringe: ousToN(d, ringe), tox: may.length ? ousToN(d, Math.min.apply(null, may)) : null };
  }
  function toxCell(L, R, col) {
    var SD = t("sd"), v = R.value;
    if (v == null) return stCell("na", "na", SD.noVal, "", col);
    if (!R.belowLoq && L.tox != null && v >= L.tox) return stCell("bad hi", "warn", SD.tox.tox, "", col);
    if (!R.belowLoq && L.ringe != null && v >= L.ringe) return stCell("bad", "warn", SD.tox.over, "", col);
    return stCell("ok", "ok", SD.tox.under, "", col);
  }
  function stdTable(d, Rs) {
    var q = d.measure, O = d.ous, A = d.agnp, SD = t("sd"), cmp = Rs.length > 1, trr = !!(A && A.trr), TL = toxLimits(d);
    var cols = [SD.colSs, SD.colRef].concat(trr ? [SD.colTrr] : [], TL ? [SD.colTox] : []);
    var ref = [ousToN(d, O.ref[0]), ousToN(d, O.ref[1])];
    var h = '<div class="std-tbl" style="--n:' + cols.length + '" role="table" aria-label="' + esc(t("timeline")) + '"><div class="st-row st-head" role="row"><span role="columnheader"></span>' +
      cols.map(function (c) { return '<span role="columnheader">' + esc(c) + "</span>"; }).join("") + "</div>";
    // Eldste prøve øverst, slik at radene leses i tidsrekkefølge
    Rs.map(function (R, i) { return i; }).reverse().forEach(function (i) {
      var R = Rs[i], s = S.samples[i], ss = R.ssCls === "ok" && s.ssMode === "stable" ? "stable" : R.ssCls;
      var ssTone = ss === "stable" || ss === "ok" ? "ok" : ss === "unknown" ? "na" : "warn";
      h += '<div class="st-row" role="row"><div class="st-smp" role="rowheader">' + (cmp ? glyph(i) : "") + "<span>" + esc(cmp ? smpTag(i) : t("measuredLbl")) + "</span>" +
        (R.value != null ? "<b>" + (R.belowLoq ? "&lt;&#8202;" : "") + num(toDisp(d, q, R.value)) + " <small>" + unitLabel(d) + "</small></b>" : "") + "</div>";
      h += stCell(ssTone, ssTone === "ok" ? "ok" : ssTone === "na" ? "q" : "wait", SD.ss[ss], "", SD.colSs);
      h += rangeCell(R, "ref", R.value, R.belowLoq, ref[0], ref[1], SD.colRef);
      if (trr) { var tv = qtyValue(d, s, A.of); h += rangeCell(R, "trr", tv, qtyBelowLoq(d, s, A.of), agnpToN(d, A.of, A.trr[0]), agnpToN(d, A.of, A.trr[1]), SD.colTrr, A.of !== q ? qtyLabel(d, A.of) : ""); }
      if (TL) h += toxCell(TL, R, SD.colTox);
      h += "</div>";
    });
    return h + "</div>";
  }

  // Forenklet figur: én linje med referanseområde, terapeutisk område og OUS varslingsgrense.
  // Bare områder som minst én prøve er gyldig for, vises.
  function drawStd(wrap, d, Rs) {
    var q = d.measure, O = d.ous, A = d.agnp, SD = t("sd"), W = Math.max(260, Math.round(wrap.clientWidth || 600));
    var D = function (n) { return toDisp(d, q, n); }, ok = function (x) { return x > 0 && isFinite(x); };
    var valid = function (a) { return Rs.some(function (R) { return !R.basis.limited[a]; }); };
    var ref = valid("ref") ? [D(ousToN(d, O.ref[0])), D(ousToN(d, O.ref[1]))] : null;
    var trr = A && A.trr && A.of === q && valid("trr") ? [D(agnpToN(d, q, A.trr[0])), D(agnpToN(d, q, A.trr[1]))] : null;
    var ringeN = O.ringe != null ? O.ringe : O.tox, ringe = ringeN != null ? D(ousToN(d, ringeN)) : null, fatal = O.fatal != null ? D(ousToN(d, O.fatal)) : null;
    var marks = Rs.map(function (R, i) { return { i: i, v: R.value != null ? D(R.value) : null, loq: R.belowLoq }; }).filter(function (m) { return m.v != null; });
    // Skala: områdene og prøvene bestemmer bredden; en fjern varslingsgrense legges bak et brudd
    var cands = [];
    if (ref) cands.push(ref[1] * 1.2); if (trr) cands.push(trr[1] * 1.15);
    marks.forEach(function (m) { cands.push(m.v * 1.12); });
    var base = Math.max.apply(null, cands.filter(ok).concat([ringe ? ringe * 0.6 : 1])), max = base, brk = false;
    if (ringe) { if (ringe <= base * 1.6) max = Math.max(base, ringe * 1.2); else brk = true; }
    var showFatal = !brk && fatal != null && fatal <= max;
    if (showFatal) max = Math.max(max, fatal * 1.12);
    var BF = 0.8, RF = 0.86;
    var X = function (v) {
      var f;
      if (!brk) f = v / max;
      else if (v <= base) f = v / base * BF;
      else if (v < ringe) f = BF + (v - base) / (ringe - base) * (RF - BF);
      else f = RF + Math.min(1, (v - ringe) / (ringe * 0.25)) * (1 - RF);
      return Math.round(Math.max(0, Math.min(1, f)) * W * 10) / 10;
    };
    var LH = 18, BR = 9, TH = 46, o = "";
    // Etiketter i én rad skyves fra hverandre; er det ikke plass, legges de i flere rader
    function place(items) {
      items.forEach(function (it, n) { it.n = n; it.w = textW(it.txt, it.big ? 12.5 : 12, it.big ? 650 : 600) + (it.icon ? 18 : 0) + 2; it.l = it.align === "start" ? it.x : it.x - it.w / 2; it.row = 0; });
      var sh = items.slice().sort(function (a, b) { return a.l - b.l; }), L = sh.map(function (it) { return Math.max(0, it.l); });
      for (var k = 1; k < sh.length; k++) L[k] = Math.max(L[k], L[k - 1] + sh[k - 1].w + 8);
      for (var j = sh.length - 1; j >= 0; j--) L[j] = Math.min(L[j], (j === sh.length - 1 ? W : L[j + 1] - 8) - sh[j].w);
      if (L.every(function (x) { return x >= 0; })) { sh.forEach(function (it, k) { it.l = L[k]; }); return items.length ? 1 : 0; }
      var rows = [];
      items.forEach(function (it) {
        it.l = Math.max(0, Math.min(it.l, W - it.w));
        for (var r = 0; ; r++) {
          rows[r] = rows[r] || [];
          if (!rows[r].some(function (o2) { return it.l < o2.l + o2.w + 8 && o2.l < it.l + it.w + 8; })) { it.row = r; rows[r].push(it); break; }
        }
      });
      return rows.length;
    }
    function put(items, yOf) { items.forEach(function (it) { o += '<span class="sf-lbl ' + it.cls + '" style="left:' + Math.round(it.l) + "px;top:" + yOf(it.row) + 'px">' + (it.icon || "") + esc(it.txt) + "</span>"; }); }
    function bracket(r, cls, y, down) { o += '<span class="sf-br ' + cls + (down ? " dn" : "") + '" style="left:' + X(r[0]) + "px;width:" + Math.max(2, X(r[1]) - X(r[0])) + "px;top:" + y + 'px"></span>'; }
    var aT = [], aN = [], bN = [], bT = [];
    if (ref) { aT.push({ txt: SD.ref, x: (X(ref[0]) + X(ref[1])) / 2, cls: "ref t", big: 1 }); aN.push({ txt: num(ref[0]), x: X(ref[0]), cls: "ref" }, { txt: num(ref[1]), x: X(ref[1]), cls: "ref" }); }
    if (ringe) { aT.push({ txt: SD.ringe, x: X(ringe), cls: "ringe t", big: 1, align: "start", icon: LIM_IC.warn }); aN.push({ txt: num(ringe), x: X(ringe), cls: "ringe", align: "start" }); }
    if (showFatal) { aT.push({ txt: SD.fatal, x: X(fatal), cls: "fatal t", big: 1, align: "start", icon: LIM_IC.warn }); aN.push({ txt: num(fatal), x: X(fatal), cls: "fatal", align: "start" }); }
    if (trr) { bT.push({ txt: SD.trr, x: (X(trr[0]) + X(trr[1])) / 2, cls: "trr t", big: 1 }); bN.push({ txt: num(trr[0]), x: X(trr[0]), cls: "trr" }, { txt: num(trr[1]), x: X(trr[1]), cls: "trr" }); }
    var nAT = place(aT), nAN = place(aN), nBN = place(bN), nBT = place(bT);
    // Over linjen: navn, klammer og grenseverdier; under linjen: verdier, klammer og navn
    var brA = nAT * LH + 3, tTop = aT.length ? nAT * LH + BR + nAN * LH + 2 : 4, yB = tTop + TH + 1;
    put(aT, function (r) { return (nAT - 1 - r) * LH; });
    put(aN, function (r) { return nAT * LH + BR + 1 + (nAN - 1 - r) * LH; });
    put(bN, function (r) { return yB + r * LH; });
    put(bT, function (r) { return yB + nBN * LH + BR + 1 + r * LH; });
    if (ref) bracket(ref, "ref", brA);
    if (trr) bracket(trr, "trr", yB + nBN * LH + 1, true);
    var H = tTop + TH + (bT.length ? nBN * LH + BR + nBT * LH + 6 : 6);
    o += '<span class="sf-track' + (fatal != null && !showFatal ? " fade" : "") + '" style="top:' + tTop + "px;height:" + TH + 'px">';
    if (ref) o += '<i class="sf-zone ref" style="left:' + X(ref[0]) + "px;width:" + Math.max(2, X(ref[1]) - X(ref[0])) + 'px"></i>';
    if (trr) o += '<i class="sf-zone trr" style="left:' + X(trr[0]) + "px;width:" + Math.max(2, X(trr[1]) - X(trr[0])) + 'px"></i>';
    if (ringe) o += '<i class="sf-zone ringe" style="left:' + X(ringe) + 'px;right:0"></i>';
    if (showFatal) o += '<i class="sf-zone fatal" style="left:' + X(fatal) + 'px;right:0"></i>';
    if (brk) o += '<i class="sf-break" style="left:' + Math.round(W * (BF + RF) / 2) + 'px"></i>';
    o += "</span>";
    // Prøvene: prikk med verdien over (eller under, hvis to verdier ligger tett)
    marks.sort(function (a, b) { return a.v - b.v; });
    marks.forEach(function (m, k) {
      var x = X(m.v), txt = (m.loq ? "< " : "") + num(m.v), w = textW(txt, 12.5, 700) + 4, prev = marks[k - 1];
      m.low = prev && !prev.low && Math.abs(x - X(prev.v)) < (w + prev.w) / 2 + 6; m.w = w;
      var lx = Math.min(Math.max(x, w / 2), W - w / 2);
      o += '<span class="sf-dot ' + (m.i ? "prev" : "new") + '" style="left:' + x + "px;top:" + (tTop + TH / 2 + (m.low ? -6 : 6)) + 'px"></span>';
      o += '<span class="sf-val" style="left:' + lx + "px;top:" + (m.low ? tTop + TH / 2 + 3 : tTop + 3) + 'px">' + esc(txt) + "</span>";
    });
    wrap.style.height = H + "px";
    wrap.innerHTML = o;
    wrap.setAttribute("aria-label", [ref ? SD.ref + " " + num(ref[0]) + "–" + num(ref[1]) : "", trr ? SD.trr + " " + num(trr[0]) + "–" + num(trr[1]) : "", ringe ? SD.ringe + " " + num(ringe) : ""]
      .concat(marks.map(function (m) { return (Rs.length > 1 ? smpTag(m.i) : t("measuredLbl")) + " " + num(m.v); })).filter(Boolean).join("; ") + " " + unitLabel(d));
  }

  // Advarsler øverst: ny prøve over OUS varslingsgrense eller på nivå med alvorlig/dødelig forgiftning
  function alertBanners(d, R0) {
    var q = d.measure, O = d.ous, A = d.agnp, BN = t("bn"), v = R0.value;
    if (v == null || R0.belowLoq) return "";
    var ringe = ousToN(d, O.ringe != null ? O.ringe : O.tox), fatal = ousToN(d, O.fatal), o = { v: cfmt(d, q, v) };
    function banner(k, icon, lim, role) {
      return '<div class="alert-bn ' + k + '" role="' + role + '"><span class="bn-ic">' + icon + "</span><div><p class=\"bn-t\">" + esc(BN[k + "T"]) + "</p><p>" + esc(fill(BN[k + "D"], { v: o.v, l: lim })) + "</p></div></div>";
    }
    if (fatal != null && v >= fatal) return banner("fatal", LIM_IC.warn, cfmt(d, q, fatal), "alert");
    if (ringe != null && v >= ringe) return banner("ringe", LIM_IC.warn, cfmt(d, q, ringe), "alert");
    if (A && A.alert != null) {
      var av = qtyValue(d, S.samples[0], A.of), al = agnpToN(d, A.of, A.alert);
      if (av != null && av >= al) { o.v = cfmt(d, A.of, av); return banner("agnp", LIM_IC.warn, cfmt(d, A.of, al), "status"); }
    }
    return "";
  }
  var ISS_IC = { timeOus: "clock", timeAgnp: "clock", timeDepot: "clock", ssNot: "hourglass", ssMaybe: "hourglass", ssUnknown: "question" };
  // Forbeholdene samles per type på tvers av prøvene, med tittel og forklaring i klartekst
  function basisGroups(d, iss) {
    var G = [], by = {}, one = S.samples.length < 2, W = t("bWho"), WL = t("bWhoL"), IS = t("bIs"), V = t("bVerb");
    iss.forEach(function (o) {
      var g = by[o.x.k];
      if (!g) { g = by[o.x.k] = { k: o.x.k, items: [], areas: [] }; G.push(g); }
      g.items.push(o);
      o.areas.forEach(function (a) { if ((a === "ref" || a === "trr") && g.areas.indexOf(a) < 0) g.areas.push(a); });
    });
    var list = function (as, map, sep) { return as.map(function (a) { return map[a]; }).join(sep); };
    var cap = function (x) { return x.charAt(0).toUpperCase() + x.slice(1); };
    return G.map(function (g) {
      var both = g.items.length > 1, i = g.items[0].i, who = one ? W.one : both ? W.both : W["n" + i];
      var v = V[g.areas.length > 1 ? "pl" : "sg"], aD = list(g.areas, t("bAreaD"), t("wAnd"));
      if (/^ss/.test(g.k)) {
        var tt = t("bSs" + g.k.slice(2));
        return { k: g.k, title: one || both ? tt : fill(t("bFor"), { t: tt, s: WL["n" + i] }), detail: fill(t("bSsD"), { a: cap(aD), v: v }) };
      }
      var hv = g.items.map(function (o) { return o.x.hv; }), same = !both || hv[0] === hv[1];
      var p = !both ? IS.sg : same ? IS.pl : IS.n0, h = same ? hv[0] : fill(t("bPair"), { a: hv[0], b: hv[1] });
      return { k: g.k, title: fill(t("bCant"), { s: who, a: list(g.areas, t("bAreaT"), t("bOr")) }),
        detail: fill(t(g.k === "timeDepot" ? "bDepotD" : "bTimeD"), { p: p, h: h, a: aD, v: v, w: g.items[0].x.w }) };
    });
  }
  // Bekreftelsestrinn før resultatet vises: hva som ikke er oppfylt
  function basisCard(d, open) {
    var h = '<section class="basis-card" aria-labelledby="bTitle"><h3 class="b-h" id="bTitle">' + ic("info") + "<span>" + t("bTitle") + '</span></h3><ul class="b-list">';
    basisGroups(d, open).forEach(function (g) {
      h += '<li class="b-item"><span class="b-ic">' + ic(ISS_IC[g.k], "ic") + '</span><div><p class="b-t">' + esc(g.title) + '</p><p class="b-d">' + esc(g.detail) + "</p></div></li>";
    });
    h += '</ul><p class="b-advice">' + t("bAdvice") + "</p>";
    h += '<div class="actions"><button type="button" class="btn btn-ghost" data-act="edit">' + t("bBack") + '</button><button type="button" class="btn btn-primary" data-act="ackBasis">' + t("bShow") + "</button></div></section>";
    return h;
  }
  // Varsel i detaljert visning (endrer ikke den faglige vurderingen)
  function basisBanner(d, iss) {
    return '<div class="b-banner" role="note">' + ic("info", "ic sm") + "<div><b>" + t("bTitle") + "</b><ul>" +
      basisGroups(d, iss).map(function (g) { return "<li>" + esc(g.title) + "</li>"; }).join("") +
      "</ul><p>" + t("bBanner") + "</p></div></div>";
  }
  function drawCharts() {
    if (!chartState) return;
    chartFont = getComputedStyle(document.body).fontFamily;
    var sf = app.querySelector(".std-fig"); if (sf) drawStd(sf, chartState.d, chartState.Rs);
    chartState.groups.forEach(function (g, k) {
      var wrap = app.querySelector('.timeline-wrap[data-g="' + k + '"]');
      if (wrap) drawChart(wrap, app.querySelector('.offscale[data-g="' + k + '"]'), chartState.d, g);
    });
  }

  function drawChart(wrap, offEl, d, g) {
    var W = Math.max(280, Math.round(wrap.clientWidth || 600)), q = g.q, narrow = W < 560, cmp = S.samples.length > 1;
    var Dp = function (n) { return toDisp(d, q, n); };
    var tips = {}, tid = 0, uid = "c" + (++chartUid);
    // Forklaringer åpnes bare fra «?»-knapper til høyre for etiketten de hører til
    var helps = [];
    function tipId(html) { tid++; tips["t" + tid] = html; return "t" + tid; }
    // Grensepille: åpner samme forklaringsboble som «?»-knappene
    function limPill(L, val, off, style) {
      return '<button type="button" class="lpill ' + L.sev + (L.k === "fatal" ? " fatal" : "") + '" data-tip="' + tipId(L.tip) + '" aria-label="' + esc(L.label + ", " + cfmt(d, q, L.n)) + '"' + (style ? ' style="' + style + '"' : "") + ">" +
        '<span class="lp-l">' + LIM_IC.warn + "<span>" + esc(L.label) + '</span></span><span class="lp-v">' + val + (off ? LIM_IC.more : "") + "</span></button>";
    }
    function helpBtn(html, about, cls, style) {
      tid++; tips["t" + tid] = html;
      return '<button type="button" class="qhelp' + (cls ? " " + cls : "") + '" data-tip="t' + tid + '" aria-label="' + esc(fill(t("helpAbout"), { x: about })) + '"' + (style ? ' style="' + style + '"' : "") + ">" + QSVG + "</button>";
    }
    function help(x, cy, html, about, cls) { helps.push(helpBtn(html, about, cls, "left:" + Math.round(x) + "px;top:" + Math.round(cy) + "px")); }
    var QW = 22;
    function lblW(r) { return textW(r.lbl, 12.5, r.lg ? 600 : 500) + (r.tag ? 5 + textW(r.tag, 12, 400) : 0); }
    function T(x, y, txt, cls, anchor) { return '<text x="' + x + '" y="' + y + '" class="' + cls + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + esc(txt) + "</text>"; }
    var blocks = g.blocks.map(function (rows, i) { return { i: i, rows: rows }; }).filter(function (b) { return b.rows.length; });
    var allRows = g.top.concat.apply(g.top, blocks.map(function (b) { return b.rows; }));
    allRows.forEach(function (r) { var src = r.src.toUpperCase(); r.lbl = r.lg ? t(r.lg) : src; r.tag = r.lg ? "(" + src + ")" : ""; r.hd = r.lg ? r.lbl + " " + r.tag : fill(t("expHd"), { src: src }); });
    var marks = g.marks.filter(function (m) { return m.v != null; });

    // Skala: prioriter det klinisk relevante området; fjerne grenser listes under grafen
    var cands = [];
    allRows.forEach(function (r) { if (!r.na) cands.push(Dp(r.hi) * (r.kind === "ref" ? 1.25 : 1.08)); });
    marks.forEach(function (m) { cands.push(Dp(m.hi || m.v) * 1.08); });
    g.limits.forEach(function (L) { L.off = false; if (L.hit.length) cands.push(Dp(L.n) * 1.06); });
    var ok = function (x) { return x > 0 && isFinite(x); };
    var base = Math.max.apply(null, cands.filter(ok).concat([0]));
    var vis = g.limits;
    vis.forEach(function (L) {
      if (L.hit.length) return;
      if (!base || Dp(L.n) * 1.06 <= base * 1.4) cands.push(Dp(L.n) * 1.06); else L.off = true;
    });
    var vmax = Math.max.apply(null, cands.filter(ok).concat([1e-9]));

    // Vannrett oppsett: fast etikettkolonne til venstre (smal skjerm: etiketter over stolpene)
    var laneLbl = function (m) { return cmp ? smpTag(m.i) : t("measuredLbl"); };
    var rng = function (r) { return r.na ? "–" : num(Dp(r.lo)) + "–" + num(Dp(r.hi)); };
    var x0 = 6;
    if (!narrow) {
      var lw = 0;
      allRows.forEach(function (r) { lw = Math.max(lw, lblW(r) + QW); if (r.bad && r.bad.length) lw = Math.max(lw, textW(badTxt(r), 11.5, 600) + 14); });
      marks.forEach(function (m) { lw = Math.max(lw, textW(laneLbl(m), 12.5, 600) + QW); });
      if (lw + 24 > W * 0.42) narrow = true;
      else x0 = Math.round(Math.max(140, lw + 24));
    }
    var x1 = W - CH.padR, pw = x1 - x0;
    var step = niceStep(vmax, Math.max(3, Math.floor(pw / 78))), max = Math.ceil(vmax / step - 1e-9) * step;
    var X = function (v) { return Math.round((x0 + Math.max(0, Math.min(1, v / max)) * pw) * 10) / 10; };
    var XN = function (n) { return X(Dp(n)); };
    function badTxt(r) {
      if (!r.bad || !r.bad.length) return "";
      return cmp && r.shared && r.bad.length < S.samples.length ? fill(t("rowLimitedOne"), { s: smpTag(r.bad[0]).toLowerCase() }) : t("rowLimited");
    }

    // Loddrett oppsett
    var y = 4, s = "", labs = "", pills = [];
    // Tall i kompakte piller (HTML-lag over grafen, med uskarp bakgrunn)
    function pill(x, cy, txt, anchor, cls) { pills.push('<span class="vpill ' + (cls || "") + " " + anchor + '" style="left:' + x + "px;top:" + (cy - CH.pill / 2) + 'px">' + txt + "</span>"); }
    function pillW(txt, big) { return textW(txt, big ? 12.5 : 11.5, big ? 700 : 600) + 12; }
    var limIn = vis.filter(function (L) { return !L.off; });
    limIn.forEach(function (L) { L.x = XN(L.n); L.txt = L.label + " " + num(Dp(L.n)); L.w = Math.ceil(lpillW(limPill(L, esc(num(Dp(L.n)))))); });
    limIn.sort(function (a, b) { return a.x - b.x; });
    var placed = [], nLanes = 0;
    limIn.forEach(function (L) {
      var left = Math.min(Math.max(L.x - L.w / 2, x0 - (narrow ? 0 : 8)), W - L.w - 2), lane = 0;
      while (placed.some(function (p) { return p.lane === lane && left < p.right + 10 && left + L.w + 10 > p.left; })) lane++;
      L.left = left; L.lane = lane; placed.push({ lane: lane, left: left, right: left + L.w });
      nLanes = Math.max(nLanes, lane + 1);
    });
    var labTop = y;
    if (nLanes) y += nLanes * CH.limLane + 4;
    marks.forEach(function (m) { m.cy = y + CH.lane - 9; y += CH.lane; });
    y += 8;
    var rowsTop = y;
    function layRow(r) {
      r.y = y;
      var note = badTxt(r);
      r.lines = [[r.lbl, r.tag]];
      if (note) r.lines.push(["!", note]);
      if (narrow) {
        r.cy = y + r.lines.length * 15 + 14;
        r.h = r.lines.length * 15 + 30;
        r.ly = y + 13;
      } else {
        r.cy = y + CH.row / 2;
        r.h = CH.row + (note ? 12 : 0);
        r.ly = r.cy + 4.5 - (note ? 6 : 0);
      }
      y += r.h;
    }
    g.top.forEach(layRow);
    var divY = null;
    blocks.forEach(function (b, k) {
      if (k === 0) { if (g.top.length) { y += CH.gap; divY = y; y += CH.gap + 4; } else y += 6; }
      else y += 14;
      b.capY = y + 12; y += 18; b.y0 = y;
      b.rows.forEach(layRow);
      b.y1 = y;
    });
    var axY = y + 2, H = axY + 4;

    // Rutenett
    if (divY != null) s += '<line class="div" x1="0" x2="' + W + '" y1="' + divY + '" y2="' + divY + '"/>';

    // Rader
    function rowSvg(r) {
      var o = "", ly = r.ly, bad = r.bad && r.bad.length;
      var th = "<b>" + esc(r.hd) + "</b>" + (r.na ? esc(r.na) : r.tip) + (bad ? "<br><b>" + esc(badTxt(r)) + "</b>" + r.bad.map(function (i) { return '<br><span class="muted">' + (cmp ? esc(smpTag(i)) + ": " : "") + esc(cap1(whyTxt(chartState.Rs[i].basis, r.area))) + ".</span>"; }).join("") : "");
      r.lines.forEach(function (ln, k) {
        var yy = ly + k * (narrow ? 15 : 14);
        if (ln[0] === "!") { labs += T(0, yy, "⚠\uFE0E " + ln[1], "lw"); return; }
        labs += '<text x="0" y="' + yy + '"><tspan class="lb' + (r.lg ? "" : " sub") + '">' + esc(ln[0]) + "</tspan>" + (ln[1] ? '<tspan class="lr" dx="5">' + esc(ln[1]) + "</tspan>" : "") + "</text>";
        help(lblW(r) + 6, yy - 4.5, th, r.hd);
      });
      if (r.na) { labs += T(x0 + 4, r.cy - 5, t("rowNa"), "lna"); return o; }
      var a = XN(r.lo), b = Math.max(a + 3, XN(r.hi)), by = r.cy - CH.bar / 2;
      // Felles rader skraveres bare når området ikke gjelder for noen av prøvene
      var hatch = bad && (!r.shared || r.bad.length >= S.samples.length);
      o += '<rect class="bar ' + r.tone + " " + r.src + (hatch ? " bad" : "") + '" x="' + a + '" y="' + by + '" width="' + (b - a) + '" height="' + CH.bar + '" rx="3"/>';
      if (hatch) o += '<rect class="hatch" x="' + a + '" y="' + by + '" width="' + (b - a) + '" height="' + CH.bar + '" rx="3" fill="url(#h' + uid + ')"/>';
      rangePills(a, b, r);
      if (r.med != null) { var mx = XN(r.med); o += '<line class="med" x1="' + mx + '" x2="' + mx + '" y1="' + (by - 2) + '" y2="' + (by + CH.bar + 2) + '"/>'; }
      return o;
    }
    // Nedre grense til venstre og øvre til høyre for stolpen; samlet når det ikke er plass
    function rangePills(a, b, r) {
      var lo = num(Dp(r.lo)), hi = num(Dp(r.hi)), both = lo + "–" + hi, gap = 5, minL = narrow ? 0 : x0 - 4;
      var wl = pillW(lo), wh = pillW(hi), wb = pillW(both);
      if (a - gap - wl >= minL && b + gap + wh <= W) { pill(a - gap, r.cy, esc(lo), "end"); pill(b + gap, r.cy, esc(hi), "start"); }
      else if (b + gap + wb <= W) pill(b + gap, r.cy, esc(both), "start");
      else if (a - gap - wb >= minL) pill(a - gap, r.cy, esc(both), "end");
      else pill((a + b) / 2, r.cy, esc(both), "mid");
    }
    g.top.forEach(function (r) { s += rowSvg(r); });
    blocks.forEach(function (b) {
      // Overskrift per døgndose; prøvemerket vises bare når prøvene har hver sin
      var cap = fill(t("rowExpected"), { dose: g.caps[b.i] });
      if (cmp && !b.rows[0].shared) labs += '<circle cx="5" cy="' + (b.capY - 4) + '" r="' + (b.i === 0 ? 4 : 3.4) + '" class="' + (b.i === 0 ? "mk-fill" : "mk-hollow") + '"/>' + T(14, b.capY, cap, "lcap");
      else labs += T(0, b.capY, cap, "lcap");
      b.rows.forEach(function (r) { s += rowSvg(r); });
    });

    // Grensemarkører
    limIn.forEach(function (L) {
      var top = labTop + L.lane * CH.limLane;
      s += '<line class="lim ' + L.sev + (L.dash ? " dash" : "") + '" x1="' + L.x + '" x2="' + L.x + '" y1="' + (top + CH.limPill) + '" y2="' + axY + '"/>';
      helps.push(limPill(L, esc(num(Dp(L.n))), false, "left:" + Math.round(L.left) + "px;top:" + top + "px"));
    });

    // Prøvemarkører: loddrett linje gjennom radene, prikk og analytisk variasjon
    marks.forEach(function (m) {
      var x = XN(m.v);
      s += '<line class="mline' + (m.i ? " prev" : "") + '" x1="' + x + '" x2="' + x + '" y1="' + m.cy + '" y2="' + axY + '"/>';
    });
    marks.forEach(function (m) {
      var x = XN(m.v), cy = m.cy;
      if (m.loq) {
        var ax = Math.max(x0, x - 22);
        s += '<line class="whisk" x1="' + ax + '" x2="' + x + '" y1="' + cy + '" y2="' + cy + '"/><path class="arrow" d="M' + (ax + 5) + " " + (cy - 4) + "L" + ax + " " + cy + "L" + (ax + 5) + " " + (cy + 4) + '"/>';
      } else if (m.cv != null) {
        var xl = XN(m.lo), xh = XN(m.hi);
        s += '<line class="whisk" x1="' + xl + '" x2="' + xh + '" y1="' + cy + '" y2="' + cy + '"/>';
        s += '<line class="whisk" x1="' + xl + '" x2="' + xl + '" y1="' + (cy - 5) + '" y2="' + (cy + 5) + '"/><line class="whisk" x1="' + xh + '" x2="' + xh + '" y1="' + (cy - 5) + '" y2="' + (cy + 5) + '"/>';
      }
      var tipM = "<b>" + esc(cmp ? smpTag(m.i) : t("measured")) + "</b>" + (m.loq ? "&lt; " : "") + esc(cfmt(d, q, m.v)) +
        (m.loq ? "<br>" + esc(t("loqShort")) : m.cv != null ? "<br>" + esc(fill(t("cvRange"), { cv: num(m.cv, 0), lo: num(Dp(m.lo)), hi: num(Dp(m.hi)) })) + " " + unitLabel(d) : "");
      s += '<circle class="' + (m.i ? "mk-hollow" : "mk-fill") + ' dot" cx="' + x + '" cy="' + cy + '" r="' + (m.i ? 4.6 : 5.5) + '"/>';
      if (!narrow) { labs += T(0, cy + 4.5, laneLbl(m), "lb"); help(textW(laneLbl(m), 12.5, 600) + 6, cy, tipM, laneLbl(m)); }
      // Målt verdi rett over prikken
      var vt = (m.loq ? "< " : "") + num(Dp(m.v)), vw = pillW(vt, true), px = Math.min(Math.max(x, vw / 2), W - vw / 2);
      pill(px, cy - 16, esc(vt), "mid", "val");
    });

    s += '<g class="labs">' + labs + "</g>";

    var aria = [t("timeline") + " (" + unitLabel(d) + ")"].concat(marks.map(function (m) { return (cmp ? smpTag(m.i) : t("measuredLbl")) + " " + (m.loq ? "< " : "") + num(Dp(m.v)); }), allRows.map(function (r) { return r.name + " " + rng(r); }), limIn.map(function (L) { return L.txt; })).join("; ");
    wrap.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(aria) + '">' +
      '<defs><pattern id="h' + uid + '" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" class="hatch-line"/></pattern></defs>' + s + "</svg>" +
      '<div class="vpills" aria-hidden="true">' + pills.join("") + '</div><div class="vhelp">' + helps.join("") + "</div>";
    wrap._tips = tips;

    var off = vis.filter(function (L) { return L.off; });
    if (offEl) {
      offEl.hidden = !off.length;
      offEl.innerHTML = off.sort(function (a, b) { return a.n - b.n; }).map(function (L) { return limPill(L, esc(num(Dp(L.n))) + " <small>" + esc(unitLabel(d)) + "</small>", true); }).join("");
      offEl._tips = tips;
    }
  }

  /* Forklaringer: snakkeboble over eller under «?»-knappen, der det er best plass.
     Mus: vises ved peking. Klikk/trykk: blir stående til man klikker et annet sted. Tastatur: fokus og Esc. */
  var tipEl = document.getElementById("tip"), tipBtn = null, tipPinned = false;
  function placeTip() {
    if (!tipBtn) return;
    if (!document.contains(tipBtn)) {
      // Grafen er tegnet på nytt: flytt boblen til den tilsvarende knappen
      var k = tipBtn._key, nb = k && app.querySelector("." + k[0] + '[data-g="' + k[1] + '"] [data-tip="' + k[2] + '"]');
      if (nb) openTip(nb, tipPinned); else closeTip();
      return;
    }
    var b = tipBtn.getBoundingClientRect(), r = tipEl.getBoundingClientRect(), gap = 10, vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var fitsUp = b.top - gap - r.height >= 8, fitsDown = b.bottom + gap + r.height <= vh - 8;
    var up = fitsUp && fitsDown ? b.top > vh - b.bottom : fitsUp || (!fitsDown && b.top > vh - b.bottom);
    var cx = b.left + b.width / 2, left = Math.max(8, Math.min(cx - r.width / 2, vw - r.width - 8));
    tipEl.dataset.side = up ? "top" : "bottom";
    tipEl.style.left = Math.round(left) + "px";
    tipEl.style.top = Math.round(up ? b.top - gap - r.height : b.bottom + gap) + "px";
    tipEl.style.setProperty("--ax", Math.round(Math.max(14, Math.min(r.width - 14, cx - left))) + "px");
  }
  function openTip(btn, pin) {
    var w = btn.closest(".timeline-wrap, .offscale");
    if (tipBtn !== btn) { var keep = tipBtn && !document.contains(tipBtn); if (tipBtn) tipBtn.classList.remove("on"); tipBtn = null; if (!keep) tipEl.hidden = true; }
    tipBtn = btn; tipPinned = !!pin;
    btn._key = w ? [w.classList[0], w.getAttribute("data-g"), btn.getAttribute("data-tip")] : null;
    tipEl.innerHTML = w && w._tips ? w._tips[btn.getAttribute("data-tip")] || "" : "";
    tipEl.hidden = false; btn.classList.add("on"); btn.setAttribute("aria-describedby", "tip");
    placeTip();
  }
  function closeTip() {
    if (tipBtn) { tipBtn.classList.remove("on"); tipBtn.removeAttribute("aria-describedby"); }
    tipBtn = null; tipPinned = false; tipEl.hidden = true;
  }
  function qOf(el) { return el && el.closest ? el.closest(".qhelp, .lpill") : null; }
  document.addEventListener("pointerover", function (e) { var b = qOf(e.target); if (e.pointerType === "mouse" && b && !tipPinned) openTip(b); });
  document.addEventListener("pointerout", function (e) { if (e.pointerType === "mouse" && !tipPinned && tipBtn && qOf(e.target) === tipBtn && qOf(e.relatedTarget) !== tipBtn) closeTip(); });
  document.addEventListener("click", function (e) {
    var b = qOf(e.target);
    if (b) { if (b === tipBtn && tipPinned) closeTip(); else openTip(b, true); }
    else if (tipBtn) closeTip();
  });
  document.addEventListener("focusin", function (e) { var b = qOf(e.target); if (b && b !== tipBtn) openTip(b); });
  document.addEventListener("focusout", function (e) { if (tipBtn && e.target === tipBtn && !tipPinned) closeTip(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && tipBtn) closeTip(); });
  window.addEventListener("scroll", placeTip, { passive: true });
  // Bare breddeendringer tegner på nytt (på mobil endres høyden når adresselinjen skjules)
  var rz, rzW = window.innerWidth; window.addEventListener("resize", function () { if (window.innerWidth === rzW) return; rzW = window.innerWidth; clearTimeout(rz); rz = setTimeout(function () { if (S.view === "results") { drawCharts(); placeTip(); [].forEach.call(document.querySelectorAll('.tile[aria-expanded="true"]'), function (b) { placePanel(b.closest(".tiles"), b); }); } }, 150); });

  /* ------------------------------------------------------------------
     8. TEMA, SPRÅK, OPPSTART
     ------------------------------------------------------------------ */
  var ICON = {
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
  };
  function themeMode() { var v = store("tdmTheme"); return v === "light" || v === "dark" ? v : "auto"; }
  function applyTheme() {
    var m = themeMode();
    if (m === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", m);
    var b = document.getElementById("themeBtn"), lbl = t(m === "auto" ? "themeAuto" : m === "light" ? "themeLight" : "themeDark");
    b.innerHTML = ICON[m]; b.title = lbl; b.setAttribute("aria-label", lbl);
  }
  document.getElementById("themeBtn").addEventListener("click", function () {
    var m = themeMode(), next = m === "auto" ? "light" : m === "light" ? "dark" : "auto";
    store("tdmTheme", next === "auto" ? "" : next); applyTheme();
  });
  function applyLang() {
    document.documentElement.lang = S.lang === "en" ? "en" : "nb";
    [].forEach.call(document.querySelectorAll("#langSeg button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === S.lang)); });
    document.getElementById("footerText").textContent = fill(t("footer"), { d: DATA.updated });
    applyTheme();
  }
  document.getElementById("langSeg").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    S.lang = b.dataset.lang; savePrefs(); applyLang(); S.view === "form" ? renderForm() : renderResults();
  });
  document.getElementById("brandLink").addEventListener("click", function (e) { e.preventDefault(); S.view = "form"; renderForm(); });

  applyLang();
  renderForm();
})();
