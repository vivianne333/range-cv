# 🎮 RANGE-CV Level-System (React + TypeScript + Vite)

## Lokal starten
```bash
npm install
npm run dev
# öffne http://localhost:5173
```

## Build & Preview
```bash
npm run build
npm run preview # http://localhost:5173
```

## Docker
Build:
```bash
docker build -t range-cv .
```
Run:
```bash
docker run --rm -p 5173:5173 range-cv
# öffne http://localhost:5173
```

## Features
- Wizard Levels 0–8 + Bonus + Quick-Start
- LocalStorage, Import/Export (JSON), Markdown-Export
- Drag-&-Drop Sortierung (Erfahrungen/Themen)
- Suche (Erfahrungen/Themen)
- Tag-Manager (Farb-Tags) + Tag-Filter
- Zuordnung Erfahrungen ↔ Themen
- Scoring & Top-5 Auswahl
- Belege/Examples, Formatwahl, Feedback, Finalisierung
