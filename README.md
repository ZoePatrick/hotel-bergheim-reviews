# Hotel Bergheim Review Management System

Eine maßgeschneiderte Web-App für das Hotel Bergheim, die TrustYou als zentrales Review-Management-Tool ersetzt.

## Features

- 📊 **Dashboard** mit Sentiment-Analyse und Themen-Ranking
- 🔍 **Bewertungsübersicht** von Google & Booking.com
- 🤖 **KI-gestützte Antwortvorschläge** via Kimi K2.5
- ⚠️ **Alarm-System** für wiederholt negative Themen
- 📝 **Direkte Antwortveröffentlichung** (vorbereitet)

## Tech Stack

- **Frontend:** Next.js 14 + TypeScript + Tailwind CSS
- **Backend:** Next.js API Routes
- **Datenbank:** Supabase (PostgreSQL)
- **KI:** Kimi K2.5 (Moonshot API)

## Setup

### 1. Umgebungsvariablen

Erstelle eine `.env.local` Datei:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Kimi K2.5 API
KIMI_API_KEY=your_moonshot_api_key
```

### 2. Supabase einrichten

1. Erstelle ein neues Projekt auf [supabase.com](https://supabase.com)
2. Führe die SQL-Migrationen aus: `supabase/migrations.sql`
3. Kopiere die API-Keys in `.env.local`

### 3. Moonshot API Key

1. Registriere dich auf [platform.moonshot.cn](https://platform.moonshot.cn)
2. Erstelle einen API-Key
3. Füge ihn zu `.env.local` hinzu

### 4. Installation & Start

```bash
npm install
npm run dev
```

Die App läuft auf [http://localhost:3000](http://localhost:3000)

## Deployment

### Vercel (empfohlen)

```bash
npm i -g vercel
vercel
```

### Railway (Backend)

```bash
railway login
railway init
railway up
```

## Projektstruktur

```
my-app/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── reviews/
│   │   ├── page.tsx          # Alle Bewertungen
│   │   └── [id]/
│   │       └── page.tsx      # Detail-Ansicht
│   └── layout.tsx
├── components/
│   ├── SentimentChart.tsx    # Stimmungs-Donut-Chart
│   ├── ThemeRanking.tsx      # Themen-Ranking
│   ├── UnansweredReviews.tsx # Unbeantwortete Bewertungen
│   ├── AlertCards.tsx        # Alarm-Karten
│   ├── ReviewList.tsx        # Bewertungs-Liste
│   └── ReviewDetail.tsx      # Detail-Ansicht mit Antwort-Editor
├── lib/
│   ├── mock-data.ts          # Mock-Daten für Tests
│   └── kimi.ts               # Kimi K2.5 API Integration
├── supabase/
│   └── migrations.sql        # Datenbank-Schema
└── README.md
```

## Nächste Schritte

- [ ] Google My Business API anbinden
- [ ] Booking.com Scraping mit Playwright
- [ ] Automatischer Abruf alle 6 Stunden
- [ ] Antwort-Veröffentlichung implementieren
- [ ] Login-Schutz einrichten
- [ ] Wochenbericht per E-Mail

## Kosten

| Komponente | Kosten/Monat |
|------------|--------------|
| Vercel (Frontend) | 0 € |
| Railway (Backend) | 0-5 € |
| Supabase | 0 € (Free Tier) |
| Kimi K2.5 API | ~5-15 € (je nach Nutzung) |
| **Gesamt** | **~5-20 €/Monat** |

## Support

Bei Fragen oder Problemen:
- Dokumentation: [Next.js](https://nextjs.org/docs)
- Supabase: [supabase.com/docs](https://supabase.com/docs)
- Moonshot API: [platform.moonshot.cn](https://platform.moonshot.cn)

---

Entwickelt für Hotel Bergheim 🏨
