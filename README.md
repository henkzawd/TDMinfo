# TDMinfo

TDMinfo er en nettside for leger som har rekvirert serumkonsentrasjon av
psykofarmaka. Man velger legemiddel, skriver inn dose, når siste dose ble tatt,
når prøven ble tatt og målt konsentrasjon. Siden viser da en tidslinje fra 0 og
oppover der prøven plasseres sammen med:

- OUS sitt referanseområde (alltid)
- OUS sin ringegrense og toksiske grense
- feilmargin (analytisk variasjon fra laboratoriets kontroller)
- valgfritt: AGNP 2026 sitt terapeutiske referanseområde, forventet område for
  dosen og AGNP sin varslingsgrense (kan hukes av på resultatsiden)

Selve linjen med prøvesvaret står alltid øverst. Forventet område for dosen vises
under, i én rad per prøve, med en strek som viser hvor prøven ligger. Grenser som
ligger langt over resten (f.eks. AGNP sin varslingsgrense) vises som en pil med
verdien ved enden av linjen, så det viktige området ikke blir presset sammen.

Skjemaet er delt i rolige kort som vises etter hverandre når legemiddel er valgt:

- **Legemiddel**: søk eller velg et nylig brukt legemiddel. Legemiddelform
  (tabletter/depot) og formulering vises bare når det er aktuelt.
- **Behandlingsvarighet**: valgfri dato for oppstart eller siste doseendring.
  Brukes til å vurdere om steady state var nådd da prøven ble tatt.
- **Dosering**: en doseringsplan med én rad per dose (dose og klokkeslett).
  Flere doser legges til med «+ Legg til dose», og radene sorteres etter
  klokkeslett når man er ferdig med en rad. Døgndosen regnes ut fortløpende.
  Under planen velges hvilken dose som ble tatt sist, dagen før eller samme dag
  som prøven. Et annet faktisk tidspunkt kan oppgis uten at planen endres.
  For depot oppgis preparat, dose, intervall og dato for siste injeksjon.
- **Prøve**: dato og klokkeslett for prøvetakingen (tid siden siste dose vises
  fortløpende) og målt konsentrasjon. Enheten kan byttes her, og verdier som
  allerede er skrevet inn regnes om.

Klokkeslett skrives som tall (f.eks. 830). Nylig brukte legemidler huskes i
nettleseren på maskinen (ingen pasientdata).

**Forventet konsentrasjon for dosen (AGNP)** regnes ut fra doseringsplanen:
hver dose bidrar ut fra hvor lenge siden den ble tatt, og bidragene legges
sammen. Med like store doser til jevne tider blir svaret det samme som før.
Beregningen vises ikke når siste inntak avviker mer enn én time fra planen,
når steady state trolig ikke er nådd, eller når prøven er tatt for tidlig eller
for sent i forhold til dosen.

Under tidslinjen kommer vurderingen som fargede bokser (prøvetidspunkt,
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
