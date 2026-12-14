# SPEKTRUM

2. semester – Eksamensprojekt  
Multimediedesigner | Erhvervsakademi København | 2026

## Om projektet

Dette er et eksamensprojekt, hvor vi udvikler en digital
løsning for et selvstændigt smykkebrand SPEKTRUM.

Formålet er at skabe en hjemmeside, der formidler brandets
visuelle identitet og håndværk gennem et digitalt smykkearkiv,
hvor brugeren kan finde inspiration, orientere sig om
prisestimater og henvende sig om specialdesignede smykker.

## Teknologier

- Astro – webframework
- HTML – struktur og semantik
- CSS – styling og responsivt design
- JavaScript – interaktivitet og funktionalitet
- Node.js – JavaScript runtime environment
- npm – package management
- Git og GitHub – versionsstyring og samarbejde
- Netlify – hosting og Continuous Deployment

## Installation og lokal udvikling

Projektet kræver Node.js og npm.

```bash
git clone https://github.com/spektrum-eksamen/spektrum.git
cd spektrum
npm install
npm run dev
```

Hjemmesiden kan herefter tilgås på http://localhost:4321.

## Kommandoer

| Kommando | Funktion |
| --- | --- |
| `npm run dev` | Starter udviklingsserveren |
| `npm run build` | Bygger hjemmesiden til produktion |
| `npm run preview` | Tester det færdige build lokalt |
## Deployment

Projektet hostes på Netlify og er konfigureret med
Continuous Deployment gennem GitHub.

Ved push til main-branchen bygges og publiceres
hjemmesiden automatisk.

Build command: `npm run build`  
Publish directory: `dist`

## Links

- [Hjemmeside](https://spektrum-eksamen.netlify.app)
- [GitHub](https://github.com/monataherzadeh/spektrum)

## Udviklet af

- Daria
- Mona 
- Sebastian
