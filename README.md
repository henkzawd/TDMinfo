# TDMinfo

TDMinfo er en nettside for leger som har rekvirert serumkonsentrasjon av
psykofarmaka. Man velger legemiddel, skriver inn dose, når siste dose ble tatt,
når prøven ble tatt og målt konsentrasjon.

Resultatsiden starter med eventuelle advarsler. Er ny prøve over OUS sin
varslingsgrense, vises et rødt banner øverst. Er den på nivå der alvorlig eller
dødelig forgiftning er rapportert, er banneret mørkt og fylt med en sterk
advarsel om at pasienten kan være i fare. Forrige prøve gir ikke banner.

Deretter kommer standardvisningen, som bare viser det prøvene er gyldige til å
sammenlignes mot:

- en enkel tabell med én rad per prøve (eldste øverst): steady state,
  referanseområde (OUS), terapeutisk område (AGNP) og toksisitet. Hver
  sammenligning er «Innenfor», «Over», «Under» eller «Kan ikke vurderes» med
  kort grunn (prøvetidspunktet passer ikke eller steady state er ikke sikkert
  nådd). Toksisitet er «Under varslingsgrensen», «Over varslingsgrensen» eller
  «Kan være toksisk» (fra OUS sitt toksiske område eller nivået der alvorlig
  eller dødelig forgiftning er rapportert, det som er lavest)
- en enkel figur med én linje: referanseområdet og det terapeutiske området
  (bare når minst én prøve er gyldig for dem), OUS sin varslingsgrense som rødt
  felt, og prøvene som prikker med verdien over. Ligger varslingsgrensen langt
  unna, vises et brudd i linjen. Ligger nivået for alvorlig/dødelig forgiftning
  utenfor det viste området, tones linjen ut mot høyre

Under standardvisningen ligger «Detaljert visning» i en skuff som åpnes med et
trykk. Den viser alle områder og grenser i én rad per område uten akse:
referanseområde, terapeutisk område, forventet konsentrasjon ved døgndosen (OUS
og AGNP, gruppert per døgndose; samme døgndose vises én gang), varslingsgrensene
og nivået for alvorlig/dødelig forgiftning som piller. Områder som ikke passer
med prøven er skravert og merket. Når et område gjelder et annet stoff enn det
som er målt (f.eks. AGNP for mianserin alene), vises det i en egen graf.
Forklaringer åpnes fra «?»-knappene og grensepillene (pek eller trykk).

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

**Tolkningsgrunnlaget vurderes først.** Er prøven tatt utenfor anbefalt tid for
OUS-områdene, eller er steady state ikke sikkert nådd, åpnes vinduet «Begrenset
vurderingsgrunnlag» når man trykker «Vis resultat». Vinduet sier kort hvilke
prøver som ikke kan vurderes mot hvilke områder, og hvorfor. Brukeren kan gå tilbake
til skjemaet eller velge «Jeg forstår – vis likevel». Passer tidspunktet bare
ikke med AGNP sitt terapeutiske område, kommer ikke vinduet; tabellen viser da
«Kan ikke vurderes» for det området. Bekreftelsen må gjøres på nytt hvis
opplysningene endres.

Under konsentrasjonskortet kommer vurderingen som fargede bokser (prøvetidspunkt,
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
