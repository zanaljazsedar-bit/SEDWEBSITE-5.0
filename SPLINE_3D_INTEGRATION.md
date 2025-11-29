# 3D Spline Animation Integration Guide

## ✅ Implementacija Uspešno Zaključena

Particle AI Brain 3D animacija iz Spline je bila uspešno integrirana kot ozadje na Hero sekcijo vaše spletne strani.

---

## 📋 Kar Sem Implementiral

### 1. **Spline Viewer Integration**
- ✅ Dodal Spline viewer v Hero komponento
- ✅ URL: `https://prod.spline.design/G6W0DvGVjlq9LBWaF8lJiP7k/scene.splinecode`
- ✅ Konfiguriran za optimalno delovanje v ozadju

### 2. **CSS Optimizacije**
```css
/* Spline Viewer Styling */
spline-viewer {
  width: 100%;
  height: 100%;
  display: block;
  background: transparent;
}

spline-viewer canvas {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover;
}
```

### 3. **TypeScript Deklaracije**
```typescript
declare namespace JSX {
  interface IntrinsicElements {
    'spline-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
      url?: string;
      loading?: 'lazy' | 'eager';
      'events-target'?: string;
      'mouse-controls'?: boolean;
      'touch-controls'?: boolean;
    }, HTMLElement>;
  }
}
```

### 4. **Responsive Design**
- ✅ Mobile: Scale 1.2x za boljši prikaz
- ✅ Desktop: Full width/height
- ✅ Prefers-reduced-motion: Animacija se samodejno izklopi

---

## 🎨 Kako Deluje

### **Struktura Layeringa:**

```
┌─────────────────────────────────────┐
│  Binary Rain (Canvas)               │  ← Bottom Layer (z-index: auto)
├─────────────────────────────────────┤
│  Spline 3D Animation                │  ← Middle Layer (opacity: 40%)
├─────────────────────────────────────┤
│  Hero Content (Text + Buttons)      │  ← Top Layer (z-index: 10)
├─────────────────────────────────────┤
│  Mouse Glow Effect                  │  ← Interactive Layer
└─────────────────────────────────────┘
```

### **Pozicioniranje:**
- `position: absolute` - Postavljena kot ozadje
- `pointer-events: none` - Ne ovira interakcij z vsebino
- `opacity: 40%` - Subtilna vidnost, ne prekriva vsebine
- `z-index: auto` - Pod glavno vsebino

---

## ⚡ Performance Optimizacije

### **1. Lazy Loading**
```tsx
<spline-viewer
  url="..."
  loading="lazy"  // Naloži samo ko je vidno
/>
```

### **2. GPU Acceleration**
```css
.hero-section {
  transform: translateZ(0);
  backface-visibility: hidden;
}
```

### **3. Memory Management**
- Spline viewer se samodejno počisti ob unmount
- Canvas animacije uporabljajo `requestAnimationFrame`
- Event listeners so pravilno odstranjeni

### **4. Bandwidth Optimization**
- Spline scena se cachira v browserju
- CDN hosting za hitre naložitve (unpkg.com)
- Compressed `.splinecode` format

---

## 📱 Responsive Breakpoints

### **Desktop (>768px)**
```css
spline-viewer {
  transform: scale(1);
  opacity: 0.4;
}
```

### **Mobile (<768px)**
```css
spline-viewer {
  transform: scale(1.2);  /* Večji zoom za boljši prikaz */
  opacity: 0.4;
}
```

### **Prefers Reduced Motion**
```css
@media (prefers-reduced-motion: reduce) {
  spline-viewer {
    display: none;  /* Izklopi za dostopnost */
  }
}
```

---

## 🔧 Dodatne Možnosti Konfiguracije

### **Metoda 1: Runtime Integration (Trenutna)**
```tsx
<spline-viewer
  url="https://prod.spline.design/G6W0DvGVjlq9LBWaF8lJiP7k/scene.splinecode"
  className="w-full h-full"
  loading="lazy"
/>
```

**Prednosti:**
- ✅ Enostavna implementacija
- ✅ Lazy loading podpora
- ✅ Avtomatično upravljanje
- ✅ Manjša velikost bundle

### **Metoda 2: Iframe Integration (Alternativa)**
```html
<iframe
  src="https://my.spline.design/particleaibrain-G6W0DvGVjlq9LBWaF8lJiP7k/"
  frameborder="0"
  width="100%"
  height="100%"
  style="pointer-events: none;"
/>
```

**Prednosti:**
- ✅ Boljša izolacija
- ✅ Sandbox okolje
- ❌ Večja velikost
- ❌ Počasnejše nalaganje

### **Metoda 3: JavaScript SDK (Napredna)**
```bash
npm install @splinetool/runtime
```

```tsx
import { Application } from '@splinetool/runtime';

useEffect(() => {
  const canvas = canvasRef.current;
  const spline = new Application(canvas);
  spline.load('https://prod.spline.design/...');

  return () => spline.dispose();
}, []);
```

**Prednosti:**
- ✅ Popoln nadzor
- ✅ Programsko upravljanje
- ✅ Event handling
- ❌ Večja kompleksnost

---

## 🎯 Z-Index Layering System

```css
/* Background Layers */
canvas (binary rain):     z-index: auto
spline-viewer:            z-index: auto
gradient overlays:        z-index: auto

/* Content Layers */
hero content:             z-index: 10
mouse glow:              z-index: auto (pointer-events: none)

/* UI Layers */
header navigation:        z-index: 50
modals/dialogs:          z-index: 100
```

---

## 🚀 Fallback Strategije

### **1. Reduced Motion**
Animacija se samodejno izklopi za uporabnike z accessibility nastavitvami:
```css
@media (prefers-reduced-motion: reduce) {
  spline-viewer { display: none; }
}
```

### **2. Low-End Devices**
Spline viewer uporablja WebGL detection:
- ✅ Če WebGL ni podprt → prikaže samo binary rain
- ✅ Avtomatična degradacija

### **3. Slow Connection**
```tsx
loading="lazy"  // Naloži samo ko je potrebno
```

---

## 🐛 Troubleshooting

### **Problem: Animacija se ne prikaže**
**Rešitev:**
1. Preverite network tab - ali se scene.splinecode naloži?
2. Preverite konzolo - ali so WebGL errrorji?
3. Preverite CSS - ali je `display: none` aktiven?

### **Problem: Slab performance**
**Rešitev:**
1. Zmanjšajte opacity (trenutno 40%)
2. Dodajte `will-change: transform` na container
3. Uporabite `transform: scale(0.8)` za manjšo resolucijo

### **Problem: Prekriva vsebino**
**Rešitev:**
1. Preverite `pointer-events: none`
2. Povečajte z-index vsebine
3. Zmanjšajte opacity animacije

### **Problem: Ne deluje na mobile**
**Rešitev:**
1. Spline podpira mobile WebGL
2. Preverite `touch-controls` atribut
3. Teston na pravem deviceu (ne samo simulator)

---

## 📊 Performance Metrics

### **Expected Load Times:**
- Initial load: ~2-3 seconds
- Cached load: <500ms
- Scene file size: ~2-5 MB

### **Expected FPS:**
- Desktop: 60 FPS
- Mobile: 30-45 FPS
- Low-end: 20-30 FPS

### **Memory Usage:**
- Idle: ~50-100 MB
- Active: ~100-150 MB
- Peak: ~200 MB

---

## 🎨 Kako Spremeniti Animacijo

### **1. Zamenjava URL-ja**
```tsx
// Stara animacija
url="https://prod.spline.design/ggLD0KE5jl4fEYRe/scene.splinecode"

// Nova animacija (Particle AI Brain)
url="https://prod.spline.design/G6W0DvGVjlq9LBWaF8lJiP7k/scene.splinecode"
```

### **2. Urejanje v Spline**
1. Pojdite na: https://my.spline.design/particleaibrain-G6W0DvGVjlq9LBWaF8lJiP7k/
2. Kliknite "Edit in Spline"
3. Naredite spremembe
4. Exportajte novo scene.splinecode
5. Posodobite URL v kodi

### **3. Prilagoditev Videza**
```tsx
// Spremeni opacity
opacity: 60%  // Bolj vidno
opacity: 20%  // Bolj subtilno

// Spremeni velikost
scale: 1.5    // Večje
scale: 0.8    // Manjše

// Spremeni pozicijo
transform: translateY(-50px)  // Pomakni gor
transform: translateX(100px)  // Pomakni desno
```

---

## 📦 Dependencies

### **Runtime:**
```json
{
  "@splinetool/viewer": "^1.11.8"
}
```

### **CDN (trenutno v uporabi):**
```html
<script
  type="module"
  src="https://unpkg.com/@splinetool/viewer@1.11.8/build/spline-viewer.js"
/>
```

---

## 🔗 Koristne Povezave

- **Spline Design Tool:** https://spline.design/
- **Viewer Documentation:** https://docs.spline.design/viewer
- **Your Scene:** https://my.spline.design/particleaibrain-G6W0DvGVjlq9LBWaF8lJiP7k/
- **Community:** https://spline.design/community

---

## ✨ Priporočila

### **Best Practices:**
1. ✅ Vedno uporabite `loading="lazy"`
2. ✅ Dodajte `pointer-events: none` za ozadje
3. ✅ Ohranjajte opacity med 30-50%
4. ✅ Testirajte na pravem mobile deviceu
5. ✅ Uporabite prefers-reduced-motion fallback

### **Ne Priporočamo:**
1. ❌ Več kot 1-2 Spline animacije na strani
2. ❌ Opacity >60% (prekriva vsebino)
3. ❌ Kompleksne interakcije v ozadju
4. ❌ Auto-play zvoka (če ima animacija audio)

---

## 📝 Changelog

### **2025-11-29**
- ✅ Integrirana Particle AI Brain animacija
- ✅ Dodane CSS optimizacije
- ✅ Dodane TypeScript deklaracije
- ✅ Implementiran responsive design
- ✅ Dodane accessibility features

---

**Status:** ✅ **Production Ready**

Animacija je pripravljena za production uporabo z vsemi optimizacijami in fallback strategijami!
