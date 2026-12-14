# TDMinfo

TDMinfo er en nettside for leger som har rekvirert serumkonsentrasjon av
psykofarmaka. Man velger legemiddel, skriver inn dose, når siste dose ble tatt,
når prøven ble tatt og målt konsentrasjon. Resultatsiden viser målt
konsentrasjon stort øverst, med analytisk variasjon (feilmargin fra
laboratoriets kontroller). Under kommer en graf med én rad per område på en
felles skala fra 0:

- OUS referanseområde (alltid) og AGNP 2026 terapeutisk område
- forventet konsentrasjon ved døgndosen (OUS og AGNP), gruppert per døgndose;
  har begge prøvene samme døgndose, vises dette bare én gang
- varslingsgrense (OUS), varslingsgrense (AGNP) og nivået der alvorlig/dødelig
  forgiftning er rapportert, som smale streker med en pille (symbol, navn og tall)

Prøven vises som en prikk med feilmargin og en loddrett strek gjennom radene.
Ved sammenligning har ny og forrige prøve hver sin markør. Hvilke områder og
grenser som vises velges under «Visningsvalg», og valget huskes. Overskredne
grenser vises alltid. Grenser som ligger langt utenfor det viktige området
vises som piller under grafen i stedet for å presse sammen skalaen. Når et område gjelder
et annet stoff enn det som er målt (f.eks. AGNP for mianserin alene), vises det
i en egen graf med sin egen målte verdi. Områder som ikke passer med
prøvetidspunktet er skravert og merket. Forklaringer åpnes fra de små
«?»-knappene til høyre for hver etikett og fra grensepillene (pek eller trykk),
og vises i en boble over eller under etter hvor det er plass.

Skjemaet er delt i rolige kort som vises etter hverandre når legemiddel er valgt:

- **Legemiddel**: søk eller velg et nylig brukt legemiddel. Legemiddelform
  (tabletter/depot) og formulering vises bare når det er aktuelt.
- **Dosering**: en doseringsplan med én rad per dose (dose og klokkeslett).
  Flere doser legges til med «+ Legg til dose», og radene sorteres etter
  klokkeslett når man er ferdig med en rad. Døgndosen regnes ut fortløpende.
  Under planen velges hvilken dose som ble tatt sist, dagen før eller samme dag
  som prøven. Et annet faktisk tidspunkt kan oppgis uten at planen endres.
  For depot oppgis preparat, dose, intervall og dato for siste injeksjon.
- **Prøve**: dato og klokkeslett for prøvetakingen (tid siden siste dose vises
  fortløpende) og målt konsentrasjon. Enheten kan byttes her, og verdier som
  allerede er skrevet inn regnes om.
- **Behandlingsvarighet**: man velger aktivt mellom «Stabil dosering over
  tilstrekkelig tid», «Nylig oppstart eller doseendring» (med dato) og «Ukjent».
  Forventet tid til steady state for legemidlet vises som hjelp.

Klokkeslett skrives i vanlige tidsfelt. Nylig brukte legemidler huskes i
nettleseren på maskinen (ingen pasientdata).

**Forventet konsentrasjon for dosen (AGNP)** regnes ut fra doseringsplanen:
hver dose bidrar ut fra hvor lenge siden den ble tatt, og bidragene legges
sammen. Med like store doser til jevne tider blir svaret det samme som før.
Beregningen vises ikke når siste inntak avviker mer enn én time fra planen,
når steady state trolig ikke er nådd, eller når prøven er tatt for tidlig eller
for sent i forhold til dosen.

**Tolkningsgrunnlaget vurderes først.** Er prøven tatt utenfor anbefalt tid,
eller er steady state ikke sikkert nådd, vises kortet «Begrenset
tolkningsgrunnlag» før grafen. Kortet forklarer hva som ikke er oppfylt, for
hvilken prøve og hvilke områder. Brukeren kan gå tilbake eller velge «Jeg
forstår – vis likevel». Etter det står et varsel over grafen, berørte områder er
skravert, og berørte vurderingsbokser viser «Kan ikke vurderes direkte».
Bekreftelsen gjelder bare den aktuelle prøven og må gjøres på nytt hvis
opplysningene endres. Målt konsentrasjon og overskridelser av ringe-, toksisk-
og varslingsgrenser vises alltid, også før bekreftelsen.

Under grafen kommer vurderingen som fargede bokser (prøvetidspunkt,
referanseområde, dose, toksisitet, steady state og eventuelt metabolitt/morstoff).
Grønn betyr «i tråd med forventet», gul at noe bør vurderes, rød toksisk område
eller prøvetidspunkt som ikke kan tolkes, og grå at det ikke kan vurderes.
Trykk på en boks for å se forklaringen.

Man kan også sammenligne med en tidligere prøve («+ Sammenlign med tidligere
prøve»). Den tidligere prøven får sin egen doseringsplan (kopiert fra den
aktuelle, men kan endres), egen dato for oppstart, eget siste inntak og
prøvetidspunkt. Da vises antall dager mellom
prøvene, endring i tall og prosent, og endring i konsentrasjon per dose.
I tillegg får man én kort konklusjon om forskjellen kan skyldes målevariasjon
(laboratoriets analytiske variasjon, beregnet med Jones-metoden). Detaljer og
forbehold vises bak det lille i-symbolet.

Siden fungerer på PC og mobil, har lyst og mørkt tema (følger enheten som
standard) og kan vises på norsk eller engelsk. Enhet kan byttes mellom nmol/L og
ng/mL.

Beregningene testes automatisk (`node --test tests/*.test.js`).

**Ingen opplysninger lagres eller sendes noe sted.** Alt regnes ut i nettleseren.
Siden trenger derfor ingen database og ingen innlogging.

## Endre verdier

Alle faglige verdier (referanseområder, grenser, AGNP-tall) ligger i filen
`data.js`. Si fra til Claude hvilke verdier som skal endres, så oppdateres de der.

## Publisering

Siden består bare av vanlige filer (`index.html`, `styles.css`, `app.js`,
`data.js`, `pk.js`, `jones.js`) og kan publiseres gratis med Vercel, slik som HLR-FAR:

1. Logg inn på <https://vercel.com> med samme konto som for HLR-FAR.
2. Velg å legge til et nytt prosjekt, og importer GitHub-prosjektet `TDMinfo`.
   Hvis det ikke dukker opp i listen, må Vercel få tilgang til det (Vercel
   viser selv en lenke for å justere GitHub-tilgangen).
3. Ikke endre noen innstillinger. Trykk «Deploy».
4. Etter et minutt får du en fast adresse som kan deles.

Etter dette publiseres nye endringer automatisk.
