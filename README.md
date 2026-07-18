# DevJoint — Proqramçıların İnkişaf Platforması

**Canlı demo:** https://endearing-fairy-e87ad8.netlify.app/

## Layihənin İzahı

DevJoint, proqramçıların bir araya gəlib real vaxtda öyrəndiyi, təcrübə
paylaşdığı və mentorlardan rəy aldığı icma platformasının tanıtım (landing)
səhifəsidir. Layihə sırf **HTML, CSS və Vanilla JavaScript** ilə, heç bir
framework və ya kitabxana istifadə etmədən, sıfırdan qurulub.

Məqsəd — semantik, responsiv, əlçatan (accessible) və təmiz kodlu bir
landing page hazırlamaq idi. Layihə addım-addım (checkpoint-lər üzrə)
inkişaf etdirilib, hər mərhələ ayrıca commit olunub.

## Xüsusiyyətlər

- **Mobile-First Responsiv Dizayn** — 3 breakpoint (mobil → tablet 768px →
  desktop 1024px), Flexbox və Grid ilə qurulub.
- **Qaranlıq/İşıqlı Mövzu** — istifadəçinin seçimi `localStorage`-da
  yadda saxlanılır, ilk yükləmədə sistem üstünlüyünə (`prefers-color-scheme`)
  baxılır.
- **Scrollspy** — scroll zamanı aktiv naviqasiya linki avtomatik vurğulanır.
- **Animasiyalı statistika sayğacı** — rəqəmlər ekrana gələndə 0-dan
  hədəf dəyərə qədər animasiya olunur (`IntersectionObserver` ilə).
- **Əlaqə forması** — tam client-side validasiya: boş sahə yoxlanışı,
  e-poçt formatı regex ilə (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), hər sahə
  üçün fərdi xəta mesajları, real-time xəta təmizlənməsi.
- **Sticky Header** — scroll edəndə kölgə effekti alır; header-in real
  hündürlüyü JS ilə ölçülüb `scroll-margin-top` üçün istifadə olunur ki,
  bölmə başlıqları header altında gizlənməsin.

## Əlçatanlıq (Accessibility)

- Skip-link — klaviatura istifadəçisi header-i keçib birbaşa məzmuna keçə bilir.
- Bütün dekorativ ikonlarda `aria-hidden="true"`.
- Bütün interaktiv elementlərdə brend rənginə uyğun `:focus-visible` konturu.
- Rəng kontrastı WCAG AA standartına uyğunlaşdırılıb (əsas rəng ağ fonda
  6.29:1, qaranlıq fonda 6.25:1 kontrast verir).
- Form xətalarında `role="alert"`, `aria-describedby`, `aria-invalid`.
- Semantik `<main>` landmarkı və düzgün heading iyerarxiyası (`h1`→`h2`→`h3`).
- `prefers-reduced-motion` dəstəyi.

## Texnologiyalar

- HTML5 (semantik struktur: `header`, `nav`, `main`, `section`, `footer`)
- CSS3 (Custom Properties, Flexbox, Grid, BEM adlandırma konvensiyası)
- Vanilla JavaScript (ES6+, `IntersectionObserver`, `localStorage`)
- Font Awesome (ikonlar üçün)

## Qeydlər

- Kodda inline `style="..."` atributu istifadə olunmayıb.
- JS-də yalnız bir yerdə `style.setProperty()` var — header hündürlüyünün
  dinamik ölçülməsi üçün CSS custom property yeniləməkdir, dekorativ
  məqsədli deyil.
- Sinif adlandırması ardıcıl BEM konvensiyasına (`block__element`,
  `block--modifier`) əsaslanır; vəziyyət class-ları (`is-active`,
  `is-invalid`, `is-scrolled`) qəsdən `is-*` prefiksi ilə ayrılıb.
- Backend olmadığı üçün əlaqə formasının göndərilməsi simulyasiya
  edilib (`setTimeout` ilə) — real layihədə bu hissə API sorğusu ilə
  əvəz olunmalıdır.

## Fayl Strukturu

```
├── index.html
├── style.css
├── script.js
└── README.md
```
