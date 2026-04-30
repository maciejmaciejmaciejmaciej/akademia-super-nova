const fs = require('fs');
const path = require('path');

const filePath = process.argv[2];

if (!filePath) {
  console.error("❌ BŁĄD UŻYCIA:");
  console.error("Użycie: npm run adapt-block <ścieżka-do-pliku>");
  process.exit(1);
}

const fullPath = path.resolve(process.cwd(), filePath);

if (!fs.existsSync(fullPath)) {
  console.error(`❌ Plik nie istnieje: ${fullPath}`);
  process.exit(1);
}

let code = fs.readFileSync(fullPath, 'utf8');
const originalCode = code;

console.log(`\n⚙️  Transformowanie bloku: ${path.basename(filePath)}...`);

// 1. TŁA (Hardcodowane kolory na Theme z index.css)
code = code.replace(/\bbg-(white|slate-50|gray-50|zinc-50)\b/g, 'bg-background');
code = code.replace(/\bbg-(slate-100|gray-100|zinc-100|slate-200|gray-200|zinc-200)\b/g, 'bg-muted');

// 2. TEKSTY (Twarde czernie/szarości na semantyczne kolory z oklch)
code = code.replace(/\btext-(slate|gray|zinc|neutral|stone)-(700|800|900|950)\b/g, 'text-foreground');
code = code.replace(/\btext-black\b/g, 'text-foreground');
code = code.replace(/\btext-(slate|gray|zinc|neutral|stone)-(400|500|600)\b/g, 'text-muted-foreground');

// 3. KRAWĘDZIE (Bordery)
code = code.replace(/\bborder-(slate|gray|zinc|neutral|stone)-(200|300)\b/g, 'border-border');

// 4. ZAOKRĄGLENIA / PROMIENIE (Wycinka twardych [28px] i wyzerowanie 4xl na systemowe)
code = code.replace(/\brounded-\[\d+px\]/g, 'rounded-lg');
code = code.replace(/\brounded-t-\[\d+px\]/g, 'rounded-t-lg');
code = code.replace(/\brounded-b-\[\d+px\]/g, 'rounded-b-lg');
code = code.replace(/\brounded-l-\[\d+px\]/g, 'rounded-l-lg');
code = code.replace(/\brounded-r-\[\d+px\]/g, 'rounded-r-lg');
code = code.replace(/\brounded-(2xl|3xl|4xl|xl)\b/g, 'rounded-lg');

// 5. CIENIE (Normalizacja cieni do spłaszczonego shadow-sm definiowanego przez zmienną --shadow-sm oklch)
code = code.replace(/\bshadow-(md|lg|xl|2xl|inner)\b/g, 'shadow-sm');
// Wyłapanie gołego 'shadow' (bez niczego) i zamiana na shadow-sm
code = code.replace(/\bshadow(?!\S)/g, 'shadow-sm');

// 6. CZCIONKI 
code = code.replace(/\bfont-(sans|inter|roboto)\b/g, 'font-body'); // Podciągnięcie pod main font

if (code !== originalCode) {
  fs.writeFileSync(fullPath, code, 'utf-8');
  console.log(`✅ ZAKOŃCZONO SUKCESEM: Kod został zintegrowany z Global CSS!\n`);
} else {
  console.log(`✨ Gotowe: Plik był już zgodny z Design Systemem, nie wymagał zmian.\n`);
}