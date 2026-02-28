# Nakshatra - Personality App PRD

## Product Specification v1.0

---

## 1. Executive Summary

### Product
**Nakshatra** - A viral-first personality app based on Vedic astrology's 27 Nakshatra system, designed for Indian Gen Z audience.

### One-Liner
"Your cosmic personality, decoded through your birth star"

### Why Now
- 500M+ Indians actively follow astrology
- Gen Z wants astrology content but hates boomer-coded apps
- Nakshatra system is **untapped** - everyone does rashis, no one does nakshatras well
- 27 personality types > 12 zodiac signs (more specific = more shareable)
- Indian creator economy is exploding - need native viral content

### Business Model
Freemium: Free core experience → Ads → Premium detailed reports → Affiliate (gemstones, puja services)

---

## 2. Target Audience

### Primary: Indian Gen Z (18-27)
- Active on Instagram Reels, YouTube Shorts, ShareChat
- Curious about astrology but not "traditional" about it
- Want self-discovery content that's aesthetic + shareable
- Speak Hinglish naturally
- Have smartphones, comfortable with apps

### Secondary: Indian Millennials (28-35)
- More serious about astrology
- Interested in compatibility (marriage market pressure)
- Will pay for detailed reports
- Cross-check with family pandits

### Psychographics
- Identity-curious ("Who am I really?")
- Socially active (share everything)
- Skeptical but curious ("I don't believe in this but let me check")
- Aesthetic-driven (won't share ugly content)

### Anti-Persona (NOT targeting)
- Hardcore jyotish believers (they want complex charts, not vibes)
- Older generation (they have their own pandits)
- People who find astrology offensive

---

## 3. Core Value Propositions

| For Users | For Business |
|-----------|--------------|
| Discover personality through birth star | Viral loop = near-zero CAC |
| Aesthetic results worth sharing | 27 content buckets (endless content) |
| Check compatibility with anyone | High engagement (daily returns) |
| Daily personalized insights | Multiple monetization paths |
| Feel seen/understood | Data on user preferences |

---

## 4. Feature Specification

### 4.1 Nakshatra Finder (Core Feature)

#### Input Required
```
- Date of Birth (required)
- Time of Birth (required for accuracy, optional fallback)
- Place of Birth (required - for timezone/coordinates)
```

#### Input UX
```
Step 1: "When were you born?"
        → Date picker (default: 2000-01-01 for Gen Z)
        
Step 2: "What time were you born?"
        → Time picker
        → "I don't know" option → Shows sunrise default + disclaimer
        
Step 3: "Where were you born?"
        → City search with autocomplete
        → Popular cities quick-select (Delhi, Mumbai, Bangalore, etc.)
```

#### Calculation Logic
```
Inputs: Date + Time + Location
        ↓
Convert to Julian Day Number
        ↓
Calculate Moon's longitude (Chandra position)
        ↓
Map longitude to Nakshatra (each nakshatra = 13°20' of zodiac)
        ↓
Output: Nakshatra name + Pada (quarter)
```

**Nakshatra Mapping:**
| # | Nakshatra | Degree Range | Rashi |
|---|-----------|--------------|-------|
| 1 | Ashwini | 0°00' - 13°20' Aries | Mesh |
| 2 | Bharani | 13°20' - 26°40' Aries | Mesh |
| 3 | Krittika | 26°40' Aries - 10°00' Taurus | Mesh/Vrishabh |
| 4 | Rohini | 10°00' - 23°20' Taurus | Vrishabh |
| 5 | Mrigashira | 23°20' Taurus - 6°40' Gemini | Vrishabh/Mithun |
| 6 | Ardra | 6°40' - 20°00' Gemini | Mithun |
| 7 | Punarvasu | 20°00' Gemini - 3°20' Cancer | Mithun/Kark |
| 8 | Pushya | 3°20' - 16°40' Cancer | Kark |
| 9 | Ashlesha | 16°40' - 30°00' Cancer | Kark |
| 10 | Magha | 0°00' - 13°20' Leo | Simha |
| 11 | Purva Phalguni | 13°20' - 26°40' Leo | Simha |
| 12 | Uttara Phalguni | 26°40' Leo - 10°00' Virgo | Simha/Kanya |
| 13 | Hasta | 10°00' - 23°20' Virgo | Kanya |
| 14 | Chitra | 23°20' Virgo - 6°40' Libra | Kanya/Tula |
| 15 | Swati | 6°40' - 20°00' Libra | Tula |
| 16 | Vishakha | 20°00' Libra - 3°20' Scorpio | Tula/Vrishchik |
| 17 | Anuradha | 3°20' - 16°40' Scorpio | Vrishchik |
| 18 | Jyeshtha | 16°40' - 30°00' Scorpio | Vrishchik |
| 19 | Mula | 0°00' - 13°20' Sagittarius | Dhanu |
| 20 | Purva Ashadha | 13°20' - 26°40' Sagittarius | Dhanu |
| 21 | Uttara Ashadha | 26°40' Sag - 10°00' Capricorn | Dhanu/Makar |
| 22 | Shravana | 10°00' - 23°20' Capricorn | Makar |
| 23 | Dhanishta | 23°20' Cap - 6°40' Aquarius | Makar/Kumbh |
| 24 | Shatabhisha | 6°40' - 20°00' Aquarius | Kumbh |
| 25 | Purva Bhadrapada | 20°00' Aquarius - 3°20' Pisces | Kumbh/Meen |
| 26 | Uttara Bhadrapada | 3°20' - 16°40' Pisces | Meen |
| 27 | Revati | 16°40' - 30°00' Pisces | Meen |

#### Output
```
{
  nakshatra: "Rohini",
  nakshatraNumber: 4,
  pada: 2,
  rashi: "Vrishabh",
  rashiEnglish: "Taurus",
  deity: "Brahma",
  symbol: "Ox cart / Chariot",
  rulingPlanet: "Moon",
  element: "Earth",
  guna: "Rajas",
  gender: "Female",
  animalSymbol: "Serpent"
}
```

### 4.2 Personality Result Card

#### Card Content Structure
```
┌─────────────────────────────────────┐
│         YOUR NAKSHATRA              │
│                                     │
│            [Symbol]                 │
│                                     │
│           ROHINI                    │
│     "The Star of Ascent"            │
│                                     │
│    ━━━━━━━━━━━━━━━━━━━━━           │
│                                     │
│  🌙 Moon ruled • 🌍 Earth element   │
│                                     │
│    ━━━━━━━━━━━━━━━━━━━━━           │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Magnetic & Attractive       │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ Luxurious taste, always     │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ Stubborn when it matters    │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ Makes everyone feel special │   │
│  └─────────────────────────────┘   │
│                                     │
│    ━━━━━━━━━━━━━━━━━━━━━           │
│                                     │
│  "You don't chase, you attract.    │
│   That's not ego, that's energy."  │
│                                     │
│    ━━━━━━━━━━━━━━━━━━━━━           │
│                                     │
│   Only 4.2% have this nakshatra    │
│                                     │
│   ──────────────────────────────   │
│   nakshatra.app • Find yours ✨    │
└─────────────────────────────────────┘
```

#### Card Specs
- **Dimensions:** 1080 x 1920px (Stories/Reels native)
- **Alt Dimensions:** 1080 x 1350px (Feed)
- **Format:** PNG for download, Dynamic OG for sharing
- **File Size:** <500KB for fast sharing

#### Visual Design Per Nakshatra
Each nakshatra gets unique:
- **Color palette** (gradient based on ruling planet)
- **Symbol/Icon** (traditional symbol, modernized)
- **Vibe** (fire signs = warm, water = cool, etc.)

### 4.3 Compatibility Checker

#### Flow
```
User A (already has nakshatra)
        ↓
"Check compatibility with someone"
        ↓
Enter Person B's details (DOB/Time/Place)
        ↓
Calculate Person B's nakshatra
        ↓
Run compatibility algorithm
        ↓
Show compatibility card
```

#### Compatibility Metrics (Traditional Ashtakoot)
```
1. Varna (1 point) - Spiritual compatibility
2. Vashya (2 points) - Mutual attraction
3. Tara (3 points) - Health & destiny
4. Yoni (4 points) - Physical compatibility
5. Graha Maitri (5 points) - Mental connection
6. Gana (6 points) - Temperament
7. Bhakoot (7 points) - Family harmony
8. Nadi (8 points) - Health of offspring

Total: 36 points
```

#### Compatibility Result Categories
| Score | Category | Hinglish Label |
|-------|----------|----------------|
| 0-18 | Poor | "Thoda mushkil hai 😬" |
| 18-24 | Average | "Chalega, effort lagega 🤷" |
| 24-30 | Good | "Solid match hai! 💪" |
| 30-36 | Excellent | "Made for each other ✨" |

#### Compatibility Card Content
```
┌─────────────────────────────────────┐
│       COMPATIBILITY CHECK           │
│                                     │
│    [You]          [Them]           │
│   ROHINI    ❤️    MRIGASHIRA        │
│                                     │
│         27/36 Points                │
│         ████████████░░░             │
│                                     │
│        "Solid Match! 💪"            │
│                                     │
│   ┌─────────────────────────────┐   │
│   │ 🧠 Mental: 5/5 - You get    │   │
│   │    each other instantly     │   │
│   └─────────────────────────────┘   │
│   ┌─────────────────────────────┐   │
│   │ ❤️ Emotional: 4/6 - Some    │   │
│   │    adjustment needed        │   │
│   └─────────────────────────────┘   │
│   ┌─────────────────────────────┐   │
│   │ 🔥 Physical: 4/4 - High     │   │
│   │    attraction energy        │   │
│   └─────────────────────────────┘   │
│                                     │
│   "You balance each other out.     │
│    They ground you, you inspire    │
│    them. Keep communication open." │
│                                     │
│   ──────────────────────────────   │
│   nakshatra.app • Check yours ✨   │
└─────────────────────────────────────┘
```

### 4.4 Daily Nakshatra Insight

#### Content Structure
```
{
  date: "2026-02-05",
  nakshatra: "Rohini",
  dailyVibe: "Creative energy is HIGH today",
  luckHour: "2pm - 4pm",
  avoidHour: "8am - 9am",
  color: "Cream/Off-white",
  tip: "Start that project you've been postponing",
  affirmation: "I attract what I deserve"
}
```

#### Notification Strategy
- **Timing:** Morning (7-9am based on user timezone)
- **Frequency:** Daily (can adjust in settings)
- **Content:** Rotate between vibe, tip, and affirmation

### 4.5 Nakshatra Community Stats

#### Show Users
- "X% of our users are [Nakshatra]"
- "You're one of X [Nakshatra] people here"
- Rarity badge for less common nakshatras

#### Leaderboard
- Most common nakshatras
- Rarest nakshatras
- Filter by city/state

---

## 5. User Flows

### 5.1 New User (From Instagram)

```
[Instagram Reel - Someone's result card]
        ↓
[Tap link in bio]
        ↓
[Landing page - "Find your Nakshatra"]
        ↓
[Enter DOB] → [Enter Time] → [Enter City]
        ↓
[Loading: "Calculating your birth star..."]
        ↓
[Result Card - Full screen]
        ↓
[CTA: Share | Save | Check Compatibility]
        ↓
[Share to Instagram Stories]
        ↓
[Soft prompt: "Save your result?"]
        ↓
[Optional: Create account]
```

### 5.2 Returning User

```
[Open app / PWA]
        ↓
[Home: Your Nakshatra card + Daily insight]
        ↓
[Actions: Share again | Compatibility | Daily detail]
        ↓
[Engage with feature]
        ↓
[Optional: Explore premium]
```

### 5.3 Compatibility Check

```
[Tap "Check Compatibility"]
        ↓
[Enter their details OR share link for them to enter]
        ↓
[Both nakshatras calculated]
        ↓
[Compatibility result card]
        ↓
[Share to Stories / Send to person]
```

### 5.4 Viral Loop

```
[User A shares result on Instagram]
        ↓
[Followers see aesthetic card]
        ↓
[Curious followers tap link]
        ↓
[New users complete their reading]
        ↓
[New users share their results]
        ↓
[Cycle continues]
```

---

## 6. Content Requirements

### 6.1 Nakshatra Profiles (27 Required)

Each nakshatra needs:

```yaml
nakshatra_profile:
  # Basic Info
  name: "Rohini"
  name_hindi: "रोहिणी"
  number: 4
  meaning: "The Red One / The Growing One"
  
  # Astronomical
  degree_range: "10°00' - 23°20' Taurus"
  rashi: "Vrishabh (Taurus)"
  ruling_planet: "Moon (Chandra)"
  deity: "Brahma (Creator)"
  symbol: "Ox cart, Chariot, Temple"
  animal_symbol: "Male Serpent"
  
  # Characteristics
  element: "Earth"
  guna: "Rajas (Action)"
  gender: "Female"
  caste: "Shudra"
  gana: "Manushya (Human)"
  
  # Personality Content (Hinglish)
  tagline: "The Star of Ascent"
  one_liner: "You don't chase, you attract."
  
  traits:
    - "Magnetic presence - log naturally attract hote hain"
    - "Luxury lover - fine taste in everything"
    - "Emotionally deep - superficial nahi ho sakte"
    - "Stubborn AF when you've decided something"
    - "Creative genius - especially in arts"
  
  strengths:
    - "Natural charm that can't be taught"
    - "Ability to make anyone feel special"
    - "Strong aesthetic sense"
    - "Patience that others envy"
  
  weaknesses:
    - "Possessive in relationships"
    - "Can be materialistic"
    - "Holds grudges forever"
    - "Jealousy issues real hai"
  
  love_style: "You love deeply and expect the same. Casual doesn't work for you. When you're in, you're ALL in. But betrayal? You'll never forget."
  
  career_fit:
    - "Fashion/Beauty industry"
    - "Arts and entertainment"
    - "Hospitality/Luxury brands"
    - "Agriculture/Real estate"
    - "Banking/Finance"
  
  compatibility:
    best_matches: ["Mrigashira", "Ashwini", "Pushya"]
    good_matches: ["Hasta", "Shravana", "Uttara Phalguni"]
    challenging: ["Vishakha", "Jyeshtha"]
  
  famous_people:
    - "Lord Krishna"
    - "Rohit Sharma" 
    - "Priyanka Chopra"
  
  daily_color: "White, Cream, Light Pink"
  lucky_number: [2, 4, 6]
  lucky_day: "Monday, Friday"
  
  # Visual
  primary_color: "#E8D5B7"
  gradient: "from-amber-100 via-rose-100 to-amber-200"
  emoji: "🌙"
```

### 6.2 Compatibility Writeups

For each compatibility score range, need:
- Headline (Hinglish)
- 3-4 line explanation
- 2-3 tips for the relationship
- Tone: Honest but hopeful (never doom-saying)

### 6.3 Daily Content

Need 30 days of content per nakshatra:
- Daily vibe (1 line)
- Lucky hours
- Color of the day
- One tip
- One affirmation

**Total: 27 nakshatras × 30 days = 810 daily entries**

(Can start with 7 days and expand)

---

## 7. Technical Architecture

### 7.1 Recommended Stack

#### Frontend
```
Framework: Next.js 14 (App Router)
Language: TypeScript
Styling: Tailwind CSS
Animations: Framer Motion
State: Zustand
PWA: next-pwa
```

#### Backend
```
Database: Supabase (PostgreSQL)
Auth: Supabase Auth (Google/Apple sign-in)
API: Next.js API Routes / Edge Functions
Image Gen: Vercel OG / Satori
```

#### Astrology Calculation
```
Option 1: swiss-ephemeris (npm package - most accurate)
Option 2: astronomy-engine (lighter, good enough)
Option 3: Pre-computed lookup tables (fastest, slight accuracy tradeoff)
```

**Recommendation:** Use `astronomy-engine` for MVP - good balance of accuracy and simplicity.

#### Infrastructure
```
Hosting: Vercel
Database: Supabase (Singapore region for India latency)
CDN: Cloudflare
Domain: nakshatra.app or mynakshatra.in
Analytics: Mixpanel / PostHog
```

### 7.2 Data Models

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  auth_provider TEXT, -- 'google' | 'apple'
  email TEXT,
  name TEXT,
  
  -- Birth details (encrypted at rest)
  birth_date DATE,
  birth_time TIME,
  birth_city TEXT,
  birth_lat DECIMAL(10, 8),
  birth_lng DECIMAL(11, 8),
  birth_timezone TEXT,
  
  -- Calculated
  nakshatra_id INTEGER,
  nakshatra_pada INTEGER,
  rashi TEXT,
  moon_longitude DECIMAL(10, 6),
  
  -- Preferences
  language TEXT DEFAULT 'hinglish',
  notifications_enabled BOOLEAN DEFAULT true,
  notification_time TIME DEFAULT '08:00'
);

-- Nakshatra Definitions (Static content)
CREATE TABLE nakshatras (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  name_hindi TEXT,
  degree_start DECIMAL(5, 2),
  degree_end DECIMAL(5, 2),
  rashi TEXT,
  ruling_planet TEXT,
  deity TEXT,
  symbol TEXT,
  element TEXT,
  guna TEXT,
  gana TEXT,
  
  -- Content (JSONB for flexibility)
  personality JSONB,
  traits JSONB,
  compatibility JSONB,
  visuals JSONB
);

-- Anonymous Sessions (for non-logged-in users)
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  nakshatra_id INTEGER,
  birth_date DATE,
  birth_time TIME,
  birth_city TEXT
);

-- Compatibility Checks
CREATE TABLE compatibility_checks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  session_id UUID REFERENCES sessions(id),
  person_a_nakshatra INTEGER,
  person_b_nakshatra INTEGER,
  score INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily Insights (Pre-generated)
CREATE TABLE daily_insights (
  id SERIAL PRIMARY KEY,
  nakshatra_id INTEGER,
  date DATE,
  vibe TEXT,
  lucky_hours TEXT,
  color TEXT,
  tip TEXT,
  affirmation TEXT
);

-- Analytics
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT, -- 'nakshatra_calculated', 'result_shared', 'compatibility_checked'
  user_id UUID,
  session_id UUID,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 7.3 API Endpoints

```
POST /api/calculate-nakshatra
  Input: { birthDate, birthTime, birthCity }
  Output: { nakshatra, pada, rashi, moonLongitude }

GET /api/nakshatra/[id]
  Output: Full nakshatra profile

POST /api/compatibility
  Input: { nakshatraA, nakshatraB }
  Output: { score, breakdown, writeup }

GET /api/daily/[nakshatraId]
  Output: Today's insight for that nakshatra

GET /api/og/[nakshatraId]
  Output: Dynamic OG image for sharing

POST /api/share
  Input: { nakshatraId, platform }
  Output: { shareUrl, imageUrl }
```

### 7.4 Nakshatra Calculation Logic

```typescript
// Simplified calculation flow
import { MoonPhase, Body, GeoVector } from 'astronomy-engine';

interface BirthDetails {
  date: Date;
  time: string; // "14:30"
  lat: number;
  lng: number;
  timezone: string;
}

interface NakshatraResult {
  nakshatra: number; // 1-27
  nakshatraName: string;
  pada: number; // 1-4
  moonLongitude: number;
  rashi: string;
}

function calculateNakshatra(birth: BirthDetails): NakshatraResult {
  // 1. Convert to UTC
  const utcDate = convertToUTC(birth.date, birth.time, birth.timezone);
  
  // 2. Get Moon's position
  const moonPos = GeoVector(Body.Moon, utcDate, false);
  
  // 3. Calculate ecliptic longitude
  const moonLongitude = calculateEclipticLongitude(moonPos);
  
  // 4. Map to Nakshatra (each = 13°20' = 13.333°)
  const nakshatraIndex = Math.floor(moonLongitude / 13.333333);
  const nakshatra = nakshatraIndex + 1; // 1-indexed
  
  // 5. Calculate Pada (each nakshatra has 4 padas of 3°20')
  const positionInNakshatra = moonLongitude % 13.333333;
  const pada = Math.floor(positionInNakshatra / 3.333333) + 1;
  
  // 6. Get Rashi (each = 30°)
  const rashiIndex = Math.floor(moonLongitude / 30);
  
  return {
    nakshatra,
    nakshatraName: NAKSHATRA_NAMES[nakshatra - 1],
    pada,
    moonLongitude,
    rashi: RASHI_NAMES[rashiIndex]
  };
}

const NAKSHATRA_NAMES = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira',
  'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha',
  'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati',
  'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha',
  'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
  'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
];
```

---

## 8. Design System

### 8.1 Visual Identity

#### Brand Personality
- Modern mystical (not traditional pandit vibes)
- Aesthetic-first (Instagram-worthy)
- Playful but meaningful
- Indian-rooted, global-looking

#### Color System

**Primary Palette:**
```css
--bg-dark: #0A0A0F;        /* Deep space black */
--bg-card: #1A1A24;        /* Card background */
--accent-gold: #D4AF37;    /* Sacred gold */
--accent-purple: #8B5CF6;  /* Mystical purple */
--text-primary: #FFFFFF;
--text-secondary: #A1A1AA;
```

**Nakshatra-Specific Palettes:**
```
Fire Nakshatras (Ashwini, Bharani, Krittika...):
  Gradient: Orange → Red → Pink

Earth Nakshatras (Rohini, Mrigashira, Pushya...):
  Gradient: Amber → Green → Teal

Air Nakshatras (Swati, Shatabhisha, Punarvasu...):
  Gradient: Blue → Cyan → White

Water Nakshatras (Ashlesha, Jyeshtha, Revati...):
  Gradient: Purple → Blue → Silver
```

#### Typography
```
Headlines: Clash Display (Bold/Semibold)
Body: DM Sans or Inter
Hindi Text: Noto Sans Devanagari
Accent: Playfair Display (for quotes)
```

### 8.2 Component Library

#### Result Card Variants
1. **Full Card** (1080×1920) - Stories/Reels
2. **Square Card** (1080×1080) - Feed posts
3. **Mini Card** (600×400) - Link previews
4. **Animated Card** - For in-app reveal

#### UI Components Needed
- Input fields (DOB, Time, City)
- City autocomplete dropdown
- Loading animation (celestial theme)
- Result card (multiple variants)
- Share button sheet
- Compatibility comparison view
- Daily insight card
- Navigation (minimal)

### 8.3 Motion Design

#### Key Animations
1. **Result Reveal:**
   - Stars gathering → Form constellation → Reveal nakshatra symbol
   - Duration: 2-3 seconds
   - Purpose: Build anticipation

2. **Card Entrance:**
   - Fade up + scale
   - Staggered trait reveals
   - Duration: 0.5-1 second

3. **Compatibility Animation:**
   - Two nakshatras approach → Meet in middle → Score reveals
   - Duration: 2 seconds

4. **Micro-interactions:**
   - Button press: Scale down + haptic
   - Share: Confetti burst
   - Scroll: Parallax on backgrounds

---

## 9. Monetization Strategy

### 9.1 Revenue Streams

#### Phase 1: Growth (Month 1-3) - No Monetization
- Focus purely on virality
- Build user base to 100K+ MAU
- Gather data on engagement patterns

#### Phase 2: Light Monetization (Month 4-6)

**Ads:**
| Placement | Format | Expected eCPM |
|-----------|--------|---------------|
| Post-result interstitial | Full-screen | ₹80-150 |
| Between compatibility checks | Native | ₹40-60 |
| Unlock detailed report | Rewarded video | ₹150-250 |

**Ad Networks for India:**
- Google AdMob (primary)
- Facebook Audience Network
- Unity Ads (for gamified elements)
- InMobi (India-specific)

#### Phase 3: Premium Features (Month 6+)

**Nakshatra Pro - ₹199/month or ₹999/year:**
- Detailed personality report (10 pages)
- Extended compatibility analysis
- Monthly nakshatra forecast
- Ad-free experience
- Priority new features

**One-Time Reports - ₹99-299 each:**
- Career compatibility report
- Relationship deep-dive
- Annual forecast

#### Phase 4: Affiliate & Partnerships (Month 9+)

**Gemstone Affiliate:**
- Recommend gemstones based on nakshatra
- Partner with verified gemstone sellers
- 10-20% commission per sale

**Puja Services:**
- Connect to puja booking platforms
- Nakshatra-specific remedies
- Commission per booking

**Matchmaking Platforms:**
- API integration with matrimonial apps
- Premium feature: "Nakshatra-verified" profiles

### 9.2 Pricing Psychology

- ₹199/month feels "affordable daily chai money"
- ₹999/year = "₹83/month" - anchor to monthly
- One-time reports priced as "less than a movie ticket"
- Free tier must be genuinely useful (not crippled)

---

## 10. Launch & Growth Strategy

### 10.1 Pre-Launch (2 Weeks Before)

**Build Hype:**
- Teaser Reels: "Your rashi is basic. Your nakshatra hits different."
- Countdown on Instagram
- Waitlist with referral program (skip the line)

**Seed Creators:**
- 20-30 astrology/lifestyle micro-influencers
- Send early access
- Brief them on content angles

### 10.2 Launch Week

**Day 1: Soft Launch**
- Open to waitlist
- Monitor for bugs
- Gather feedback

**Day 2-3: Creator Wave**
- All seeded creators post
- Engage with every post
- Feature best UGC

**Day 4-7: Amplify**
- Boost best-performing organic content
- Launch branded hashtag: #MyNakshatra
- PR to Indian tech/lifestyle media

### 10.3 Content Strategy (Ongoing)

**Daily:**
- Daily nakshatra posts (rotate through 27)
- Story polls/quizzes
- User result reposts

**Weekly:**
- Compatibility content (trending couples)
- "This week's nakshatra energy" post
- Memes based on nakshatra stereotypes

**Monthly:**
- New moon / Full moon special content
- Festival-related content (Navratri, Diwali)
- Monthly forecast posts

### 10.4 Viral Mechanics

**Built-in Virality:**
1. Beautiful result cards (share-worthy)
2. Compatibility requires two people
3. Rarity stats ("Only 3% have your nakshatra")
4. "Tag someone who's definitely [Nakshatra]" prompts

**Content Angles for Creators:**
- "POV: You're dating a Rohini nakshatra"
- "Nakshatra compatibility check with my bestie"
- "Red flags of each nakshatra"
- "Guess my nakshatra based on my personality"
- "Rating each nakshatra's [trait]"

---

## 11. Localization

### 11.1 Language Support

**Priority 1 (MVP):**
- Hinglish (default) - English + Hindi casual mix
- English (pure)

**Priority 2 (Post-launch):**
- Hindi (pure Devanagari)
- Tamil
- Telugu
- Kannada
- Marathi

### 11.2 Hinglish Content Guidelines

**Tone:**
- Casual, not formal
- Like texting a friend
- Mix Hindi particles naturally
- Avoid overly Sanskritized Hindi

**Examples:**
```
❌ "Aapka nakshatra Rohini hai, jo ki chandrama dwara shaasit hai"
✅ "Your nakshatra is Rohini - Moon ruled, naturally magnetic 🌙"

❌ "Aapki compatibility utkriṣṭ hai"  
✅ "You two? Solid match hai! 💪"

❌ "Please enter your date of birth"
✅ "When's your birthday? 🎂"
```

---

## 12. Success Metrics

### 12.1 North Star Metrics

| Metric | Month 1 | Month 3 | Month 6 |
|--------|---------|---------|---------|
| MAU | 25,000 | 150,000 | 500,000 |
| Calculations | 50,000 | 400,000 | 1,500,000 |
| Share Rate | 20% | 30% | 35% |
| Viral Coefficient | 1.1 | 1.3 | 1.5 |

### 12.2 Funnel Metrics

```
Impressions → Link Clicks: 3-5% CTR
Link Clicks → Start Flow: 70%
Start → Complete Calculation: 85%
Complete → Share: 25-35%
Share → New User: 0.5-1 per share
```

### 12.3 Engagement Metrics

- **Sessions per user per week:** 3+
- **Compatibility checks per user:** 2+
- **Return rate (7-day):** 25%
- **Push notification opt-in:** 40%
- **Daily insight open rate:** 15%

### 12.4 Revenue Metrics (Post-Monetization)

- **ARPDAU (ads):** ₹0.5-1.5
- **Premium conversion:** 2-4%
- **LTV:** ₹50-150

---

## 13. Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Calculation accuracy complaints | High | Medium | Disclaimer + "Time unknown" option |
| Low share rate | Medium | High | A/B test card designs aggressively |
| Cultural backlash ("making fun of astrology") | Low | Medium | Respectful tone, disclaimer |
| Competitor copies | High | Medium | Speed + brand building |
| Platform algorithm changes | High | High | Diversify: IG + YouTube + ShareChat |
| Server costs spike | Medium | Medium | Edge caching, optimize calculations |

---

## 14. Timeline

| Phase | Duration | Deliverables |
|-------|----------|--------------|
| **Content** | 1 week | 27 nakshatra profiles, compatibility logic |
| **Design** | 1 week | UI/UX, result cards, brand assets |
| **Frontend** | 2 weeks | Full UI with mock data |
| **Backend** | 1 week | Calculation engine, API, database |
| **Integration** | 0.5 week | Connect frontend + backend |
| **Testing** | 0.5 week | QA, performance, share testing |
| **Soft Launch** | 0.5 week | Waitlist release, bug fixes |
| **Full Launch** | - | Creator push, PR |
| **Total** | **6-7 weeks** | Production-ready |

---

## 15. Open Questions

1. **Domain:** nakshatra.app vs mynakshatra.in vs nakshatra.co.in?
2. **Calculation library:** astronomy-engine vs swiss-ephemeris?
3. **City database:** GeoNames vs Google Places API?
4. **Should we include remedies/gemstones in MVP?** (Controversial but monetizable)
5. **Paid creator budget:** ₹25K-50K for launch?

---

## Appendix A: All 27 Nakshatras Quick Reference

| # | Name | Ruler | Symbol | Element |
|---|------|-------|--------|---------|
| 1 | Ashwini | Ketu | Horse head | Fire |
| 2 | Bharani | Venus | Yoni/Vulva | Fire |
| 3 | Krittika | Sun | Razor/Flame | Fire |
| 4 | Rohini | Moon | Ox cart | Earth |
| 5 | Mrigashira | Mars | Deer head | Earth |
| 6 | Ardra | Rahu | Teardrop | Water |
| 7 | Punarvasu | Jupiter | Bow/Quiver | Air |
| 8 | Pushya | Saturn | Flower/Circle | Water |
| 9 | Ashlesha | Mercury | Serpent | Water |
| 10 | Magha | Ketu | Throne | Fire |
| 11 | Purva Phalguni | Venus | Hammock | Fire |
| 12 | Uttara Phalguni | Sun | Bed | Fire |
| 13 | Hasta | Moon | Hand | Earth |
| 14 | Chitra | Mars | Pearl | Fire |
| 15 | Swati | Rahu | Coral | Air |
| 16 | Vishakha | Jupiter | Archway | Fire |
| 17 | Anuradha | Saturn | Lotus | Water |
| 18 | Jyeshtha | Mercury | Earring | Water |
| 19 | Mula | Ketu | Roots | Fire |
| 20 | Purva Ashadha | Venus | Fan/Tusk | Earth |
| 21 | Uttara Ashadha | Sun | Tusk | Earth |
| 22 | Shravana | Moon | Ear/Trident | Air |
| 23 | Dhanishta | Mars | Drum | Earth |
| 24 | Shatabhisha | Rahu | Circle | Air |
| 25 | Purva Bhadrapada | Jupiter | Sword | Fire |
| 26 | Uttara Bhadrapada | Saturn | Twin | Water |
| 27 | Revati | Mercury | Fish/Drum | Water |

---

*Last Updated: February 2026*
*Version: 1.0*
*Status: Ready for Build*
