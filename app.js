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
      startLbl: "Dato for oppstart eller siste doseendring", startHint: "Brukes til å vurdere om steady state var nådd da prøven ble tatt.",
      ssDays: "{d} døgn før prøvetaking", ssExp: "steady state ventes etter {s} døgn",
      planH: "Doseringsplan", doseLbl: "Dose", clockLbl: "Klokkeslett", addDose: "Legg til dose", removeDose: "Fjern dose", dailyDose: "Døgndose",
      railDose: "Dose", railSample: "Prøvetaking", planFirst: "Fyll inn dose og klokkeslett i planen først.", planEmpty: "Ingen doser fylt inn",
      lastH: "Siste dose tatt", lastDayLbl: "Dag for siste dose", dayBefore: "Dagen før", sameDayL: "Samme dag", dayHint: "Regnet fra prøvetakingsdatoen.",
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
      err: { plan: "Fyll inn dose og klokkeslett.", order: "Prøven må være tatt etter siste dose.", startDate: "Datoen er etter prøvetakingen.", injOrder: "Injeksjonen må være gitt før prøven ble tatt." },
      tiles: {
        time: "Prøvetidspunkt", ref: "Referanseområde", dose: "Dose", tox: "Toksisitet", ss: "Steady state", mpr: "Metabolitt/morstoff", cmp: "Endring fra forrige prøve"
      },
      sumAll: "I tråd med forventet", sumSome: "{n} punkt bør vurderes", sumSomeP: "{n} punkter bør vurderes", sumTox: "Toksisk område – se toksisitet",
      assessNew: "Vurdering", assessPrev: "Vurdering – forrige prøve", tapHint: "Trykk på en boks for detaljer.",
      st: {
        timeOk: "Passer ({h})", timeAgnp: "Passer ikke med AGNP ({h})", timeBad: "Utenfor anbefalt tidspunkt ({h})",
        refIn: "Innenfor {r}", refAbove: "Over {r}", refBelow: "Under {r}", refNear: "Nær grensen ({r})", refTiming: "Innenfor, men usikkert tidspunkt",
        toxOk: "Under ringegrensen", toxRinge: "Over ringegrensen", toxTox: "I toksisk område", toxNone: "Ingen OUS-grense angitt",
        doseOk: "Vanlig for dosen", doseAbove: "Høyere enn vanlig for dosen", doseBelow: "Lavere enn vanlig for dosen", doseNa: "Ikke tilgjengelig", doseAgnp: "Avvik fra AGNP-forventning", doseTiming: "Vanlig for dosen, men usikkert tidspunkt",
        ssOk: "Trolig nådd", ssMaybe: "Muligens ikke nådd", ssNot: "Trolig ikke nådd", ssNa: "Ikke vurdert (dato mangler)",
        mprOk: "Normalt forhold ({v})", mprOut: "Utenfor normalt ({v})", mprNa: "Ikke vurdert",
        cmpOk: "{p} · i tråd med dosen", cmpWarn: "{p} · bør vurderes", cmpNa: "Kan ikke vurderes", cmpWithin: "{p} · kan skyldes målevariasjon", cmpLarger: "{p} · større enn målevariasjon"
      },
      reviewTitle: "Under faglig gjennomgang", reviewLbl: "Under gjennomgang",
      doseOus: "Vis forventet område for dosen (OUS-data)", doseShort: "Forventet ved dose (OUS)",
      inDose: "Vanlig nivå for dosen {dose}: 10.–90. persentil {r}, median {m}{n}.",
      belowDose: "Lavere enn 90 % av målingene ved dosen {dose} (10.–90. persentil {r}, median {m}{n}). Mulige årsaker: ufullstendig etterlevelse, rask omsetning eller tidspunkt.",
      aboveDose: "Høyere enn 90 % av målingene ved dosen {dose} (10.–90. persentil {r}, median {m}{n}). Mulige årsaker: langsom omsetning (genetikk, hemmere), nedsatt nyre-/leverfunksjon eller tidspunkt.",
      doseOf: "Gjelder {x}.", doseInterp: "interpolert mellom {a} og {b}", doseN: ", n = {n}",
      doseNaRange: "Forventet område for dosen (OUS-data) finnes bare for døgndoser {a}–{b}.",
      doseNaDepot: "Forventet område for dosen (OUS-data) gjelder tablettbehandling og vises ikke for depot.",
      doseTipBody: "10.–90. persentil av målte konsentrasjoner ved denne døgndosen i rutine-TDM (OUS OneNote; {src}). Strek = median.",
      cmpDoseOus: "Forventet område for dosene (OUS-data): ny dose {a}, forrige dose {b}.",
      sDoseTab: "Konsentrasjoner ved ulike doser", sDoseTabV: "Tabell for døgndoser {a}–{b} mg ({src})",
      agnpTrr: "Vis AGNP terapeutisk referanseområde", agnpDrr: "Vis AGNP forventet område for dosen", agnpAlert: "Vis AGNP varslingsgrense",
      agnpTrrShort: "AGNP terapeutisk område", agnpDrrShort: "AGNP forventet for dose", agnpAlertShort: "AGNP varslingsgrense",
      timeline: "Konsentrasjon", interpretation: "Vurdering", comparison: "Sammenlikning av prøvene", sources: "Verdier og kilder for",
      legRef: "OUS referanseområde", legRinge: "Over OUS ringegrense", legTox: "OUS toksisk område", legCv: "Feilmargin (± analytisk CV)",
      legNew: "Ny prøve", legPrev: "Forrige prøve", rowExpected: "forventet ved {dose}", offTox: "Toksisk ≥", offAlert: "AGNP varsling",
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
      drrSsUnknown: "Om steady state var nådd er ikke vurdert, fordi dato for oppstart eller siste doseendring mangler.",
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
      tipRef: "OUS referanseområde", tipRingeT: "OUS ringegrense", tipToxT: "OUS toksisk område",
      tipRefBody: "Basert på Referanseområdeprosjektet (10.–90. persentil ved vanlige doser).",
      tipLevel: "Anbefalingsnivå for TDM", tipBasis: "Grunnlag",
      tipTimingBad: "Gjelder ikke for dette prøvetidspunktet.",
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
      startLbl: "Date of start or last dose change", startHint: "Used to assess whether steady state had been reached when the sample was taken.",
      ssDays: "{d} days before sampling", ssExp: "steady state expected after {s} days",
      planH: "Dosing schedule", doseLbl: "Dose", clockLbl: "Time", addDose: "Add dose", removeDose: "Remove dose", dailyDose: "Daily dose",
      railDose: "Dose", railSample: "Sampling", planFirst: "Enter dose and time in the schedule first.", planEmpty: "No doses entered",
      lastH: "Last dose taken", lastDayLbl: "Day of last dose", dayBefore: "Day before", sameDayL: "Same day", dayHint: "Relative to the sampling date.",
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
      err: { plan: "Enter dose and time.", order: "The sample must be taken after the last dose.", startDate: "The date is after the sampling.", injOrder: "The injection must be given before the sample was taken." },
      tiles: {
        time: "Sampling time", ref: "Reference range", dose: "Dose", tox: "Toxicity", ss: "Steady state", mpr: "Metabolite/parent", cmp: "Change from previous sample"
      },
      sumAll: "Consistent with expectations", sumSome: "{n} point should be reviewed", sumSomeP: "{n} points should be reviewed", sumTox: "Toxic range – see toxicity",
      assessNew: "Assessment", assessPrev: "Assessment – previous sample", tapHint: "Tap a box for details.",
      st: {
        timeOk: "Suitable ({h})", timeAgnp: "Does not match AGNP ({h})", timeBad: "Outside recommended time ({h})",
        refIn: "Within {r}", refAbove: "Above {r}", refBelow: "Below {r}", refNear: "Close to the limit ({r})", refTiming: "Within, but uncertain timing",
        toxOk: "Below the alert limit", toxRinge: "Above the alert limit", toxTox: "In the toxic range", toxNone: "No OUS limit given",
        doseOk: "Typical for the dose", doseAbove: "Higher than typical for the dose", doseBelow: "Lower than typical for the dose", doseNa: "Not available", doseAgnp: "Deviates from AGNP expectation", doseTiming: "Typical for the dose, but uncertain timing",
        ssOk: "Probably reached", ssMaybe: "Possibly not reached", ssNot: "Probably not reached", ssNa: "Not assessed (date missing)",
        mprOk: "Normal ratio ({v})", mprOut: "Outside normal ({v})", mprNa: "Not assessed",
        cmpOk: "{p} · consistent with the dose", cmpWarn: "{p} · should be reviewed", cmpNa: "Cannot be assessed", cmpWithin: "{p} · may be measurement variation", cmpLarger: "{p} · larger than measurement variation"
      },
      reviewTitle: "Under professional review", reviewLbl: "Under review",
      doseOus: "Show expected range for the dose (OUS data)", doseShort: "Expected at dose (OUS)",
      inDose: "Typical level for the dose {dose}: 10th–90th percentile {r}, median {m}{n}.",
      belowDose: "Lower than 90% of measurements at the dose {dose} (10th–90th percentile {r}, median {m}{n}). Possible causes: partial adherence, fast metabolism or timing.",
      aboveDose: "Higher than 90% of measurements at the dose {dose} (10th–90th percentile {r}, median {m}{n}). Possible causes: slow metabolism (genetics, inhibitors), impaired renal/hepatic function or timing.",
      doseOf: "Applies to {x}.", doseInterp: "interpolated between {a} and {b}", doseN: ", n = {n}",
      doseNaRange: "The expected range for the dose (OUS data) is only available for daily doses {a}–{b}.",
      doseNaDepot: "The expected range for the dose (OUS data) applies to oral treatment and is not shown for depot.",
      doseTipBody: "10th–90th percentile of measured concentrations at this daily dose in routine TDM (OUS OneNote; {src}). Line = median.",
      cmpDoseOus: "Expected ranges for the doses (OUS data): new dose {a}, previous dose {b}.",
      sDoseTab: "Concentrations at different doses", sDoseTabV: "Table for daily doses {a}–{b} mg ({src})",
      agnpTrr: "Show AGNP therapeutic reference range", agnpDrr: "Show AGNP expected range for the dose", agnpAlert: "Show AGNP alert level",
      agnpTrrShort: "AGNP therapeutic range", agnpDrrShort: "AGNP expected for dose", agnpAlertShort: "AGNP alert level",
      timeline: "Concentration", interpretation: "Assessment", comparison: "Comparison of samples", sources: "Values and sources for",
      legRef: "OUS reference range", legRinge: "Above OUS alert limit", legTox: "OUS toxic range", legCv: "Margin of error (± analytical CV)",
      legNew: "New sample", legPrev: "Previous sample", rowExpected: "expected at {dose}", offTox: "Toxic ≥", offAlert: "AGNP alert",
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
      drrSsUnknown: "Whether steady state had been reached has not been assessed because the date of start or last dose change is missing.",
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
      tipRef: "OUS reference range", tipRingeT: "OUS alert limit", tipToxT: "OUS toxic range",
      tipRefBody: "Based on the Reference Range Project (10th–90th percentile at usual doses).",
      tipLevel: "Level of recommendation for TDM", tipBasis: "Basis",
      tipTimingBad: "Not valid for this sampling time.",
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
      startDate: "", sDate: sDate == null ? PK.isoDate(new Date()) : sDate, sTime: "", values: {}, lt: {}, editPlan: false };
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
    show: Object.assign({ dose: true, trr: false, drr: false, alert: false }, prefs.show || {}),
    view: "form",
    drugId: null,
    samples: [],
    errors: {}
  };
  S.samples = [newSample(null)];
  function savePrefs() { store("tdmPrefs", JSON.stringify({ lang: S.lang, units: S.units, show: S.show })); }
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
        if (S.show.trr) {
          if (!r.timingAgnp) N.push([r.timingOus ? "warn" : "err", fill(t("agnpTimingBad"), { h: num(r.hours, 1), w: winTxtL(aw) }), "time"]);
          else N.push(["ok", fill(t("agnpTimingOk"), { w: winTxtL(aw) }), "time"]);
        }
      }
    }

    // Steady state: tid fra oppstart/siste doseendring til prøvetakingen
    var ssDays = PK.daysBetween(s.startDate, s.sDate), ss = ssExpected(d, s);
    if (ssDays != null && ssDays >= 0 && ss) {
      r.ssCls = PK.ssStatus(ssDays, ss);
      N.push([r.ssCls === "ok" ? "ok" : "warn", fill(t(r.ssCls === "not" ? "ssNot" : r.ssCls === "maybe" ? "ssMaybe" : "ssOk"), { d: num(ssDays) + " " + t("dayUnit"), s: rangeTxt(ss) }), "ss"]);
    } else if (s.form === "depot") N.push(["info", t("ssDepotGeneric"), "ss"]);

    if (r.value == null) return r;
    var v = r.value, cvF = r.cv != null ? r.cv / 100 : 0;
    r.lo = v * (1 - cvF); r.hi = v * (1 + cvF);

    // OUS
    var ref = [ousToN(d, d.ous.ref[0]), ousToN(d, d.ous.ref[1])];
    var rt = rfmt(d, q, ref[0], ref[1]);
    var cls = v < ref[0] ? "below" : v > ref[1] ? "above" : "in";
    r.refCls = cls; r.refTxt = rt;
    N.push([cls === "in" ? (r.timingOus ? "ok" : "warn") : "warn", fill(t(cls === "in" ? "inRef" : cls === "below" ? "belowRef" : "aboveRef"), { r: rt }), "ref"]);
    if (cvF && ((r.lo < ref[0] && r.hi > ref[0]) || (r.lo < ref[1] && r.hi > ref[1])))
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
    if (S.show.trr && d.agnp && d.agnp.trr) {
      var aq = d.agnp.of, av = qtyValue(d, s, aq);
      var tr = [agnpToN(d, aq, d.agnp.trr[0]), agnpToN(d, aq, d.agnp.trr[1])];
      r.trr = { of: aq, lo: tr[0], hi: tr[1], value: av };
      if (av != null) {
        var tt = rfmt(d, aq, tr[0], tr[1]);
        var c2 = av < tr[0] ? "belowTrr" : av > tr[1] ? "aboveTrr" : "inTrr";
        N.push([!r.timingAgnp ? "info" : c2 === "inTrr" ? "ok" : "warn", fill(t(c2), { r: tt }) + (r.timingAgnp ? "" : " (" + t("tipTimingBad").toLowerCase().replace(/\.$/, "") + ")"), "ref"]);
        if (aq !== q) N.push(["info", fill(t("trrOf"), { x: qtyLabel(d, aq), v: cfmt(d, aq, av) }), "ref"]);
      }
    }
    if (S.show.alert && d.agnp && d.agnp.alert != null) {
      var alq = d.agnp.of, alv = qtyValue(d, s, alq), al = agnpToN(d, alq, d.agnp.alert);
      r.alert = { of: alq, v: al };
      if (alv != null && alv >= al) N.push(["err", fill(t("overAlert"), { v: cfmt(d, alq, al) }), "tox"]);
    }
    // OUS forventet for dose (konsentrasjoner ved ulike doser)
    if (S.show.dose && d.doseTab) {
      var DT = d.doseTab;
      if (s.form === "depot") N.push(["info", t("doseNaDepot"), "dose"]);
      else if (r.daily != null) {
        var iv2 = doseInterval(d, r.daily);
        if (!iv2) N.push(["info", fill(t("doseNaRange"), { a: num(DT.doses[0]), b: num(DT.doses[DT.doses.length - 1]) + " " + doseUnit(d) }), "dose"]);
        else {
          r.dose = iv2;
          iv2.forEach(function (x) {
            var xv = qtyValue(d, s, x.of); if (xv == null) return;
            var o = { dose: x.interp ? dfmt(d, r.daily) + " (" + x.interp + ")" : dfmt(d, r.daily), r: rfmt(d, x.of, x.lo, x.hi), m: cfmt(d, x.of, x.med), n: x.n ? fill(t("doseN"), { n: x.n }) : "" };
            var c4 = xv < x.lo ? "belowDose" : xv > x.hi ? "aboveDose" : "inDose";
            if (!r.doseCls || c4 !== "inDose") r.doseCls = c4;
            N.push([c4 === "inDose" ? (r.timingOus ? "ok" : "warn") : "warn", fill(t(c4), o) + (x.of !== q ? " " + fill(t("doseOf"), { x: qtyLabel(d, x.of) }) : ""), "dose"]);
          });
        }
      }
    }
    // AGNP forventet for dose
    if (S.show.drr) {
      var drr = calcDrr(d, s, r);
      r.drr = drr;
      if (drr.why) N.push(["info", fill(t("drrNa"), { why: drr.why }), "dose"]);
      else {
        var dv = qtyValue(d, s, drr.of), dtt = rfmt(d, drr.of, drr.lo, drr.hi);
        if (dv != null) {
          var c3 = r.drrCls = dv < drr.lo ? "belowDrr" : dv > drr.hi ? "aboveDrr" : "inDrr";
          N.push([c3 === "inDrr" ? "ok" : "warn", fill(t(c3), { r: dtt }), "dose"]);
        }
        N.push(["info", fill(t("drrNote"), { plan: planText(d, s), d: dfmt(d, r.daily), h: num(r.hours, 1) }) + (drr.devMin > 0 ? " " + fill(t("drrDev"), { m: num(drr.devMin, 0) }) : "") + (r.ssCls == null ? " " + t("drrSsUnknown") : "") + (drr.extrap ? " " + t("drrExtrap") : ""), "dose"]);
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
        N.push([ratio < rr[0] || ratio > rr[1] ? "warn" : "ok", fill(t(ratio < rr[0] || ratio > rr[1] ? "mprOut" : "mpr"), o), "mpr"]);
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
  function ssLive(d, s) {
    var ss = ssExpected(d, s), days = PK.daysBetween(s.startDate, s.sDate);
    if (days != null && days < 0) return '<span class="live bad">' + t("err").startDate + "</span>";
    var exp = ss ? fill(t("ssExp"), { s: rangeTxt(ss) }) : "";
    if (days == null) return exp ? '<span class="live">' + exp + "</span>" : "";
    var st = PK.ssStatus(days, ss);
    return '<span class="live ' + (st === "ok" ? "ok" : st ? "warn" : "") + '">' + fill(t("ssDays"), { d: num(days) }) + (exp ? " · " + exp : "") + "</span>";
  }
  function durationFields(i) {
    var d = drug(), s = S.samples[i];
    return dateInput(i, "startDate", t("startLbl"), true) + '<p class="hint">' + t("startHint") + '</p><div class="live-row" id="ss' + i + '">' + ssLive(d, s) + "</div>";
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
        { act: "sameDay", v: 1, on: !!s.sameDay, html: t("sameDayL") }]) + '<p class="hint">' + t("dayHint") + "</p></div>" +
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
    h += '<div class="block">' + subHead("duration", t("cDur")) + durationFields(i) + "</div>";
    h += '<div class="block">' + subHead("last", s.form === "depot" ? t("lastInj") : t("lastH")) + (s.form === "depot" ? injBlock(i) : lastBlock(i)) + "</div>";
    h += '<div class="block">' + subHead("clock", t("sampleTimeH")) + sampleTimeFields(i) + "</div>";
    h += '<div class="block">' + subHead("conc", t("concH")) + concFields(i) + "</div>";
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
      h += '<section class="card" data-sample="0">' + cardHead("duration", t("cDur")) + durationFields(0) + "</section>";
      h += '<section class="card" data-sample="0">' + cardHead("dosing", t("cDosing"));
      if (s.form === "depot") h += '<div class="block">' + depotPlan(0) + '</div><div class="block">' + subHead("last", t("lastInj")) + injBlock(0) + "</div>";
      else h += '<div class="block">' + subHead("plan", t("planH")) + planEditor(0) + '</div><div class="block">' + subHead("last", t("lastH")) + lastBlock(0) + "</div>";
      h += "</section>";
      h += '<section class="card" data-sample="0">' + cardHead("sample", t("cSample")) +
        '<div class="block">' + subHead("clock", t("sampleTimeH")) + sampleTimeFields(0) + "</div>" +
        '<div class="block">' + subHead("conc", t("concH"), unitSeg()) + concFields(0) + "</div></section>";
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
    if (fresh) { S.drugId = id; S.samples = [newSample(drug())]; S.errors = {}; }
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
      clearErr(i, f);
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
    if (el.dataset && el.dataset.show) { S.show[el.dataset.show] = el.checked; savePrefs(); renderResults(); }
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
    else if (act === "submit") submit();
    else if (act === "reset") { S.drugId = null; S.samples = [newSample(null)]; S.errors = {}; renderForm(); }
    else if (act === "edit") { S.view = "form"; renderForm(); window.scrollTo(0, 0); }
    else if (act === "tile") {
      var grid = b.closest(".tiles"), open = b.getAttribute("aria-expanded") !== "true";
      [].forEach.call(grid.querySelectorAll(".tile"), function (x) { x.setAttribute("aria-expanded", "false"); var pn = document.getElementById(x.getAttribute("aria-controls")); if (pn) pn.hidden = true; });
      if (open) { b.setAttribute("aria-expanded", "true"); placePanel(grid, b); document.getElementById(b.getAttribute("aria-controls")).hidden = false; }
    }
    else if (act === "more") { var box = document.getElementById(b.getAttribute("aria-controls")), open2 = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", open2); if (box) box.hidden = !open2; }
  });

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
    var sd = PK.daysBetween(s.startDate, s.sDate); if (sd != null && sd < 0) E.startDate = 1;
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
    S.view = "results"; renderResults(); window.scrollTo(0, 0);
  }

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

    // Tidslinje
    h += '<section class="card"><div class="card-head"><h2>' + t("timeline") + " <span class=\"tag\">" + esc(unitLabel(d)) + "</span></h2>" + unitSeg() + "</div>";
    h += '<div class="timeline-wrap" id="tl"></div><div class="legend" id="legend"></div>';
    h += '<div class="toggles">' +
      toggle("dose", t("doseOus")) + toggle("trr", t("agnpTrr")) + toggle("drr", t("agnpDrr")) + toggle("alert", t("agnpAlert")) + "</div></section>";

    // Under gjennomgang
    if (d.review && d.review.length) h += '<div class="review-banner"><span class="rv">!</span><div>' + d.review.map(function (x) { return "<p><b>" + t("reviewTitle") + ":</b> " + esc(nm(x)) + "</p>"; }).join("") + "</div></div>";

    // Vurdering (bokser) – ny prøve, med sammenlikning som egen boks
    h += tilesSection(d, R0, 0, R1 ? compareDetails(d, R0, R1) : null);
    if (R1) h += tilesSection(d, R1, 1, null);

    h += sourcesCard(d);
    app.innerHTML = h;
    drawTimeline(d, R0, R1);
  }
  function toggle(k, label) { return '<label class="check"><input type="checkbox" data-show="' + k + '"' + (S.show[k] ? " checked" : "") + "><span>" + label + "</span></label>"; }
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
      if (R0.daily > 0 && R1.daily > 0 && s0.form === s1.form) {
        var cd0 = R0.value / R0.daily, cd1 = R1.value / R1.daily, cdp = (cd0 - cd1) / cd1 * 100;
        h += '<div class="item"><div class="k">' + t("cmpCd") + '</div><div class="v ' + (cdp > 0 ? "up" : cdp < 0 ? "down" : "") + '">' + (cdp > 0 ? "+" : "") + num(cdp, 0) + " %</div></div>";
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
      if (R0.dose && R1.dose && R0.dose.length && R1.dose.length) { hasDoseNote = true;
        var dz = function (R) { return R.dose.map(function (x) { return rfmt(d, x.of, x.lo, x.hi) + (x.of !== q ? " (" + qtyLabel(d, x.of) + ")" : ""); }).join(", "); };
        notes.push(["info", fill(t("cmpDoseOus"), { a: dd(s0, R0) + ": " + dz(R0), b: dd(s1, R1) + ": " + dz(R1) })]);
      }
      if (S.show.drr && R0.drr && R1.drr && !R0.drr.why && !R1.drr.why) { hasDoseNote = true; }
      if (S.show.drr && R0.drr && R1.drr && !R0.drr.why && !R1.drr.why)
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
    var rn = by("ref"), rl = R.value == null ? "grey" : tileLevel(rn), rs = "–";
    if (R.value != null) rs = R.refCls === "above" ? fill(ST.refAbove, { r: R.refTxt }) : R.refCls === "below" ? fill(ST.refBelow, { r: R.refTxt }) :
      (!R.timingOus ? ST.refTiming : rl === "yellow" ? fill(ST.refNear, { r: R.refTxt }) : fill(ST.refIn, { r: R.refTxt }));
    tiles.push({ k: "ref", lvl: rl, sum: rs, notes: rn, kv: true });
    // Dose
    var dn = by("dose"), dl = tileLevel(dn);
    var ds = dl === "grey" ? ST.doseNa : R.doseCls === "aboveDose" ? ST.doseAbove : R.doseCls === "belowDose" ? ST.doseBelow : dl === "yellow" ? (R.drrCls && R.drrCls !== "inDrr" ? ST.doseAgnp : !R.timingOus ? ST.doseTiming : ST.doseAgnp) : ST.doseOk;
    tiles.push({ k: "dose", lvl: dl, sum: ds, notes: dn });
    // Toksisitet
    var xn = by("tox"), xl = R.toxCls === "tox" ? "red" : R.toxCls === "ringe" ? "yellow" : R.toxCls === "none" ? (tileLevel(xn) === "grey" ? "grey" : tileLevel(xn)) : (tileLevel(xn) === "grey" ? "green" : tileLevel(xn));
    if (R.value == null) xl = "grey";
    tiles.push({ k: "tox", lvl: xl, sum: R.toxCls === "tox" ? ST.toxTox : R.toxCls === "ringe" ? ST.toxRinge : R.toxCls === "none" ? ST.toxNone : ST.toxOk, notes: xn, toxInfo: true });
    // Steady state
    var sn = by("ss"), sl = tileLevel(sn);
    var ssSum = R.ssCls === "ok" ? ST.ssOk : R.ssCls === "maybe" ? ST.ssMaybe : R.ssCls === "not" ? ST.ssNot : ST.ssNa;
    tiles.push({ k: "ss", lvl: sl, sum: ssSum, notes: sn });
    // Metabolitt/morstoff
    if (d.mpr) {
      var mn = by("mpr"), ml = tileLevel(mn);
      tiles.push({ k: "mpr", lvl: ml, sum: R.mpr != null ? fill(ml === "yellow" ? ST.mprOut : ST.mprOk, { v: num(R.mpr, 2) }) : ST.mprNa, notes: mn });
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
    var sumCls = toxRed || anyRed ? "red" : bad.length ? "yellow" : "green";
    var sumTxt = toxRed ? t("sumTox") : bad.length ? fill(bad.length === 1 ? t("sumSome") : t("sumSomeP"), { n: bad.length }) : t("sumAll");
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
     7. TIDSLINJE (SVG)
     ------------------------------------------------------------------ */
  function niceStep(range, target) {
    var raw = range / target, mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag;
    return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag;
  }
  function drawTimeline(d, R0, R1) {
    var wrap = document.getElementById("tl"); if (!wrap) return;
    var W = Math.max(300, wrap.clientWidth || 600), q = d.measure, O = d.ous;
    var ref = [ousToN(d, O.ref[0]), ousToN(d, O.ref[1])], ringe = ousToN(d, O.ringe), tox = ousToN(d, O.tox);
    var tipsHtml = {}, tipId = 0;
    function tip(html) { tipId++; tipsHtml["t" + tipId] = html; return ' class="tl-hit" data-tip="t' + tipId + '"'; }

    // Skala i visningsenhet
    var D = function (n) { return toDisp(d, q, n); };
    var cands = [D(ref[1]) * 1.6];
    if (ringe != null) cands.push(D(ringe) * 1.25);
    [R0, R1].forEach(function (R) {
      if (!R || R.value == null) return;
      cands.push(D(R.hi || R.value) * 1.12);
      if (R.trr && R.trr.of === q) cands.push(D(R.trr.hi) * 1.2);
      if (R.drr && !R.drr.why && R.drr.of === q) cands.push(D(R.drr.hi) * 1.1);
      if (R.dose) R.dose.forEach(function (x) { if (x.of === q) cands.push(D(x.hi) * 1.1); });
    });
    // Toksisk grense og AGNP-varslingsgrense tas bare med når de ligger nær nok.
    // Ligger de langt unna, vises de som en pil ved enden av linjen i stedet for å presse sammen skalaen.
    var base = Math.max.apply(null, cands.filter(function (x) { return x > 0 && isFinite(x); }));
    var offScale = [];
    var far = function (n, f, lbl) { if (n == null || !(n > 0)) return; if (D(n) * f <= base * 1.4) cands.push(D(n) * f); else offScale.push({ n: n, lbl: lbl }); };
    far(tox, 1.3, "tox");
    var alertN = S.show.alert && d.agnp && d.agnp.alert != null && d.agnp.of === q ? agnpToN(d, q, d.agnp.alert) : null;
    far(alertN, 1.15, "alert");
    var vmax = Math.max.apply(null, cands.filter(function (x) { return x > 0 && isFinite(x); }));
    var step = niceStep(vmax, W < 480 ? 4 : 6), max = Math.ceil(vmax / step) * step;
    var L = 14, Rr = 14, plotW = W - L - Rr;
    var X = function (disp) { return L + Math.max(0, Math.min(1, disp / max)) * plotW; };
    var XN = function (n, qq) { return X(toDisp(d, qq || q, n)); };

    // Tilleggsområder. Hovedlinjen ligger alltid øverst og flytter seg ikke.
    // Under aksen kommer én rad per prøve med de doseavhengige områdene stablet.
    var lanes = [];
    var Rs = [R0, R1].filter(Boolean), cmp = Rs.length > 1;
    var mcol = function (i) { return i === 0 ? "var(--marker-new)" : "var(--marker-prev)"; };
    var tagS = function (i) { return i === 0 ? t("legNew") : t("legPrev"); };
    var cap = function (x) { return x.charAt(0).toUpperCase() + x.slice(1); };
    Rs.forEach(function (R, i) {
      (R.dose || []).forEach(function (x) { lanes.push({ type: "dose", R: R, i: i, x: x, of: x.of, lo: x.lo, hi: x.hi }); });
      if (S.show.drr && R.drr && !R.drr.why) lanes.push({ type: "drr", R: R, i: i, of: R.drr.of, lo: R.drr.lo, hi: R.drr.hi });
    });
    var trrLane = null;
    if (S.show.trr && d.agnp) { var A = d.agnp; trrLane = { type: "trr", of: A.of, lo: agnpToN(d, A.of, A.trr[0]), hi: agnpToN(d, A.of, A.trr[1]) }; lanes.push(trrLane); }
    var labelRows = 2, rowH = 16, trackH = 30, stripeH = 9;
    var y0 = labelRows * rowH + 8;
    var ty = y0, th = trackH, body = "";
    var STY = { dose: ["var(--dose-soft)", "var(--dose)", "var(--dose)"], trr: ["var(--agnp-soft)", "var(--agnp)", "var(--agnp)"], drr: ["var(--gold-soft)", "var(--gold-line)", "var(--gold)"] };
    function stripe(ln, y, h, tipHtml, txt) {
      var c = STY[ln.type], x1 = XN(ln.lo, ln.of), x2 = Math.max(x1 + 2, XN(ln.hi, ln.of)), o = "";
      o += '<rect x="' + x1 + '" y="' + y + '" width="' + (x2 - x1) + '" height="' + h + '" rx="' + (h / 2) + '" style="fill:' + c[0] + ";stroke:" + c[1] + ";stroke-width:1.5;pointer-events:none;" + (ln.bad ? "stroke-dasharray:4 3;opacity:.55" : "") + '"/>';
      var tw = txt.length * 6 + 6, tx = x2 + 6 + tw <= W ? x2 + 6 : x1 - 6 - tw >= 0 ? x1 - 6 - tw : null;
      if (tx != null) o += '<text x="' + tx + '" y="' + (y + h / 2 + 3.5) + '" style="fill:' + c[2] + ';font-size:10.5px;font-weight:600;pointer-events:none">' + esc(txt) + "</text>";
      var hx1 = tx != null && tx < x1 ? tx : x1, hx2 = tx != null && tx > x1 ? tx + tw : x2;
      o += '<rect x="' + hx1 + '" y="' + (y - 2) + '" width="' + (hx2 - hx1) + '" height="' + (h + 4) + '" style="fill:transparent"' + tip(tipHtml) + "/>";
      return o;
    }
    function tick(ln, i, y, h) {
      var v = ln.of === q ? Rs[i].value : qtyValue(d, S.samples[i], ln.of); if (v == null) return "";
      var x = XN(v, ln.of);
      return '<line x1="' + x + '" x2="' + x + '" y1="' + (y - 1) + '" y2="' + (y + h + 1) + '" style="stroke:' + mcol(i) + ';stroke-width:2.5;pointer-events:none"/>';
    }
    var yy = ty + th;
    // AGNP terapeutisk område: gjelder begge prøvene, tynn stripe rett under hovedlinjen
    if (trrLane) {
      var aq = trrLane.of; trrLane.bad = !R0.timingAgnp;
      var tipH = "<b>" + t("agnpTrrShort") + (aq !== q ? " (" + esc(qtyLabel(d, aq)) + ")" : "") + "</b>" + esc(rfmt(d, aq, trrLane.lo, trrLane.hi)) +
        "<br>" + t("tipLevel") + ": " + t("levels")[A.level] + "<br>" + t("tipBasis") + ": " + esc(A.basis.map(function (b) { return t("basis")[b]; }).join(", ")) +
        '<br><span class="muted">' + esc(nm(A.note)) + "</span>" + "<br>" + t("sTime") + ": " + esc(winTxtL(A.time)) + (trrLane.bad ? "<br><b>" + t("tipTimingBad") + "</b>" : "");
      yy += 5;
      body += stripe(trrLane, yy, 8, tipH, t("agnpTrrShort") + (aq !== q ? " – " + qtyLabel(d, aq) : ""));
      Rs.forEach(function (R, i) { body += tick(trrLane, i, yy, 8); });
      yy += 8;
    }
    var axY = yy + 6;
    // Én rad per prøve
    var ry = axY + 40, gTop = ry - 13, rowsHtml = "";
    Rs.forEach(function (R, i) {
      var its = lanes.filter(function (l) { return l.i === i; }); if (!its.length) return;
      var sm = S.samples[i];
      var dtxt = doseTxt(d, sm, R);
      rowsHtml += '<text x="' + L + '" y="' + ry + '" style="fill:' + mcol(i) + ';font-size:11.5px;font-weight:700;pointer-events:none">' + esc(cmp ? tagS(i) + " · " + fill(t("rowExpected"), { dose: dtxt }) : cap(fill(t("rowExpected"), { dose: dtxt }))) + "</text>";
      var sy = ry + 6;
      its.forEach(function (ln) {
        var lt, tp;
        if (ln.type === "dose") {
          var x = ln.x;
          lt = "OUS" + (x.of !== q ? " – " + qtyLabel(d, x.of) : "");
          tp = "<b>" + t("doseShort") + "</b>" + esc(dtxt) + (x.interp ? " (" + esc(x.interp) + ")" : "") + (x.of !== q ? " – " + esc(qtyLabel(d, x.of)) : "") +
            "<br>" + esc(rfmt(d, x.of, x.lo, x.hi)) + ", median " + esc(cfmt(d, x.of, x.med)) + (x.n ? " (n = " + x.n + ")" : "") +
            '<br><span class="muted">' + esc(fill(t("doseTipBody"), { src: d.doseTab.src === "Reis2009" ? "Reis et al. 2009" : "Jönsson et al. 2019" })) + "</span>";
          rowsHtml += stripe(ln, sy, stripeH, tp, lt);
          var mx = XN(x.med, x.of);
          rowsHtml += '<line x1="' + mx + '" x2="' + mx + '" y1="' + (sy + 2) + '" y2="' + (sy + stripeH - 2) + '" style="stroke:var(--dose);stroke-width:1.5;opacity:.7;pointer-events:none"/>';
        } else {
          lt = "AGNP" + (ln.of !== q ? " – " + qtyLabel(d, ln.of) : "");
          tp = "<b>" + t("agnpDrrShort") + "</b>" + esc(rfmt(d, ln.of, ln.lo, ln.hi)) + "<br>" + esc(planText(d, sm)) + (R.drr.extrap ? '<br><span class="muted">' + esc(t("drrExtrap")) + "</span>" : "");
          rowsHtml += stripe(ln, sy, stripeH, tp, lt);
        }
        rowsHtml += tick(ln, i, sy, stripeH);
        sy += stripeH + 3;
      });
      ry = sy + 26;
    });
    var gBot = ry - 26;
    var H = gBot > gTop ? gBot + 6 : axY + 26;
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(t("timeline")) + '">';
    // svake hjelpelinjer fra aksen ned gjennom radene
    if (gBot > gTop) for (var gv = step; gv < max - 1e-9; gv += step) s += '<line x1="' + X(gv) + '" x2="' + X(gv) + '" y1="' + gTop + '" y2="' + gBot + '" style="stroke:var(--border);stroke-dasharray:2 4"/>';

    // Hovedspor
    s += '<rect x="' + L + '" y="' + ty + '" width="' + plotW + '" height="' + th + '" rx="8" style="fill:var(--zone-low)"/>';
    var refTip = "<b>" + t("tipRef") + "</b>" + esc(rfmt(d, q, ref[0], ref[1])) + '<br><span class="muted">' + t("tipRefBody") + " " + t("sWin") + ": " + esc(winTxtL(O.window || [12, 24])) + (O.dose ? ". " + t("sDose") + ": " + O.dose[0] + "–" + O.dose[1] + " " + doseUnit(d) : "") + "</span>";
    s += '<rect x="' + XN(ref[0]) + '" y="' + ty + '" width="' + Math.max(2, XN(ref[1]) - XN(ref[0])) + '" height="' + th + '" style="fill:var(--zone-ref)"' + tip(refTip) + "/>";
    if (ringe != null) {
      var rEnd = tox != null && tox > ringe ? XN(tox) : L + plotW;
      s += '<rect x="' + XN(ringe) + '" y="' + ty + '" width="' + Math.max(0, rEnd - XN(ringe)) + '" height="' + th + '" style="fill:var(--zone-ringe)"' + tip("<b>" + t("tipRingeT") + "</b>≥ " + esc(cfmt(d, q, ringe))) + "/>";
    }
    if (tox != null) {
      var tx0 = XN(Math.max(tox, ringe || 0));
      if (ringe != null && tox < ringe) tx0 = XN(tox);
      s += '<rect x="' + tx0 + '" y="' + ty + '" width="' + Math.max(0, L + plotW - tx0) + '" height="' + th + '" rx="0" style="fill:var(--zone-tox)"' + tip("<b>" + t("tipToxT") + "</b>≥ " + esc(cfmt(d, q, tox)) + (O.fatal ? '<br><span class="muted">' + esc(fill(t("fatal"), { v: cfmt(d, q, ousToN(d, O.fatal)) })) + "</span>" : "")) + "/>";
    }
    // avrunde endene
    s += '<rect x="' + L + '" y="' + ty + '" width="' + plotW + '" height="' + th + '" rx="8" style="fill:none;stroke:var(--border)"/>';

    // Grenser utenfor skalaen
    if (offScale.length) {
      var osTxt = offScale.map(function (o) { return (o.lbl === "tox" ? t("offTox") : t("offAlert")) + " " + num(toDisp(d, q, o.n)); }).join(" · ") + " ›";
      s += '<text x="' + (L + plotW - 8) + '" y="' + (ty + th / 2 + 4) + '" text-anchor="end" style="fill:var(--text);font-size:11px;font-weight:600;pointer-events:none">' + esc(osTxt) + "</text>";
    }
    // AGNP varslingsgrense
    if (alertN != null && !offScale.some(function (o) { return o.lbl === "alert"; })) {
      var ax = XN(agnpToN(d, q, d.agnp.alert));
      s += '<line x1="' + ax + '" x2="' + ax + '" y1="' + (y0 - 2) + '" y2="' + (ty + th + 4) + '" style="stroke:var(--zone-tox);stroke-width:2;stroke-dasharray:4 3"/>';
      s += '<rect x="' + (ax - 6) + '" y="' + (y0 - 2) + '" width="12" height="' + (ty + th + 6 - y0) + '" style="fill:transparent"' + tip("<b>" + t("agnpAlertShort") + "</b>" + esc(cfmt(d, q, agnpToN(d, q, d.agnp.alert))) + '<br><span class="muted">' + t("tipLevel") + ": " + t("levels")[d.agnp.level] + "</span>") + "/>";
    }

    s += body + rowsHtml;

    // Akse
    for (var v = 0; v <= max + 1e-9; v += step) {
      var x = X(v);
      s += '<line x1="' + x + '" x2="' + x + '" y1="' + axY + '" y2="' + (axY + 5) + '" style="stroke:var(--text-muted)"/>';
      s += '<text x="' + x + '" y="' + (axY + 18) + '" text-anchor="' + (v === 0 ? "start" : v >= max - 1e-9 ? "end" : "middle") + '" style="fill:var(--text-muted);font-size:11px">' + num(v) + "</text>";
    }

    // Markører (prøver)
    var marks = [];
    Rs.forEach(function (R, i) { if (R.value != null) marks.push({ R: R, i: i, x: XN(R.value) }); });
    marks.sort(function (a, b) { return a.x - b.x; });
    marks.forEach(function (m, k) { m.w = ((Rs.length > 1 ? (m.i === 0 ? t("legNew") : t("legPrev")) + ": " : "") + num(toDisp(d, q, m.R.value))).length * 7 + 12; m.row = k > 0 && (m.x - marks[k - 1].x) < (m.w + marks[k - 1].w) / 2 ? (marks[k - 1].row + 1) % 2 : 0; });
    marks.forEach(function (m) {
      var R = m.R, col = m.i === 0 ? "var(--marker-new)" : "var(--marker-prev)";
      var lblY = 12 + m.row * rowH, cy = ty + th / 2;
      if (R.cv != null) {
        var xl = XN(R.lo), xh = XN(R.hi);
        s += '<rect x="' + xl + '" y="' + (cy - 5) + '" width="' + Math.max(1, xh - xl) + '" height="10" rx="5" style="fill:' + col + ';opacity:.22"/>';
        s += '<line x1="' + xl + '" x2="' + xh + '" y1="' + cy + '" y2="' + cy + '" style="stroke:' + col + ';stroke-width:2"/>';
        s += '<line x1="' + xl + '" x2="' + xl + '" y1="' + (cy - 6) + '" y2="' + (cy + 6) + '" style="stroke:' + col + ';stroke-width:2"/><line x1="' + xh + '" x2="' + xh + '" y1="' + (cy - 6) + '" y2="' + (cy + 6) + '" style="stroke:' + col + ';stroke-width:2"/>';
      }
      s += '<line x1="' + m.x + '" x2="' + m.x + '" y1="' + (lblY + 4) + '" y2="' + (cy - 7) + '" style="stroke:' + col + ';stroke-width:1.5;stroke-dasharray:2 2"/>';
      var tipM = "<b>" + (m.i === 0 ? (Rs.length > 1 ? t("legNew") : t("measuredLbl")) : t("legPrev")) + "</b>" + esc(cfmt(d, q, R.value)) + (R.cv != null ? "<br>" + t("margin") + " ±" + num(R.cv, 0) + " %: " + esc(rfmt(d, q, R.lo, R.hi)) : "");
      s += '<circle cx="' + m.x + '" cy="' + cy + '" r="7" style="fill:' + (m.i === 0 ? col : "var(--surface)") + ";stroke:" + col + ';stroke-width:2.5"' + tip(tipM) + "/>";
      var anchor = m.x < 60 ? "start" : m.x > W - 60 ? "end" : "middle";
      s += '<text x="' + m.x + '" y="' + lblY + '" text-anchor="' + anchor + '" style="fill:' + col + ';font-size:12px;font-weight:700">' + esc((Rs.length > 1 ? (m.i === 0 ? t("legNew") : t("legPrev")) + ": " : "") + num(toDisp(d, q, R.value))) + "</text>";
    });
    s += "</svg>";
    wrap.innerHTML = s;
    wrap._tips = tipsHtml;

    // Tegnforklaring
    var lg = '<span><i style="background:var(--zone-ref)"></i>' + t("legRef") + "</span>";
    if (ringe != null && (tox == null || ringe < tox)) lg += '<span><i style="background:var(--zone-ringe)"></i>' + t("legRinge") + "</span>";
    if (tox != null) lg += '<span><i style="background:var(--zone-tox)"></i>' + t("legTox") + "</span>";
    if (R0.cv != null) lg += '<span><i style="background:var(--marker-new);opacity:.3"></i>' + t("legCv") + "</span>";
    if (lanes.some(function (l) { return l.type === "dose"; })) lg += '<span><i style="background:var(--dose-soft);border:1.5px solid var(--dose)"></i>' + t("doseShort") + "</span>";
    if (lanes.some(function (l) { return l.type === "trr"; })) lg += '<span><i style="background:var(--agnp-soft);border:1.5px solid var(--agnp)"></i>' + t("agnpTrrShort") + "</span>";
    if (lanes.some(function (l) { return l.type === "drr"; })) lg += '<span><i style="background:var(--gold-soft);border:1.5px solid var(--gold-line)"></i>' + t("agnpDrrShort") + "</span>";
    if (alertN != null && !offScale.some(function (o) { return o.lbl === "alert"; })) lg += '<span><i style="background:none;border-left:2px dashed var(--zone-tox);width:8px;border-radius:0"></i>' + t("agnpAlertShort") + "</span>";
    if (R1) lg += '<span><i style="background:var(--marker-new);border-radius:50%;width:10px"></i>' + t("legNew") + '</span><span><i style="border:2px solid var(--marker-prev);border-radius:50%;width:10px"></i>' + t("legPrev") + "</span>";
    document.getElementById("legend").innerHTML = lg;
  }

  /* Verktøytips (mus og berøring) */
  var tipEl = document.getElementById("tip"), tipPinned = false;
  function showTip(target, x, y) {
    var wrap = target.closest(".timeline-wrap"); if (!wrap || !wrap._tips) return;
    tipEl.innerHTML = wrap._tips[target.getAttribute("data-tip")] || ""; tipEl.hidden = false;
    var r = tipEl.getBoundingClientRect(), px = Math.min(window.innerWidth - r.width - 12, Math.max(12, x - r.width / 2)), py = y - r.height - 14;
    if (py < 8) py = y + 18;
    tipEl.style.left = px + "px"; tipEl.style.top = py + "px";
  }
  document.addEventListener("mousemove", function (e) {
    if (tipPinned) return;
    var tg = e.target.closest && e.target.closest(".tl-hit");
    if (tg) showTip(tg, e.clientX, e.clientY); else tipEl.hidden = true;
  });
  document.addEventListener("click", function (e) {
    var tg = e.target.closest && e.target.closest(".tl-hit");
    if (tg) { tipPinned = true; showTip(tg, e.clientX, e.clientY); } else { tipPinned = false; tipEl.hidden = true; }
  });
  window.addEventListener("scroll", function () { if (tipPinned) { tipPinned = false; tipEl.hidden = true; } }, { passive: true });
  var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { if (S.view === "results") { var d = drug(); drawTimeline(d, evaluate(d, S.samples[0]), S.samples.length > 1 ? evaluate(d, S.samples[1]) : null); [].forEach.call(document.querySelectorAll('.tile[aria-expanded="true"]'), function (b) { placePanel(b.closest(".tiles"), b); }); } }, 150); });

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
