od kazdego uwa# Bulwar Design System Mapping

Ten dokument to **jedyne i ostateczne źródło prawdy (Source of Truth)**, mapujące surowe właściwości CSS i tokeny projektowe na konkretne klasy Tailwind, które MUSZĄ być używane w każdym nowym bloku, komponencie Shadcn i stronie aplikacji. Wszelkie "hardcodowane" wartości (`bg-slate-100`, `rounded-2xl`, hex/rgb) są surowo zabronione.

Zestawienie opiera się całkowicie na wdrożonym pliku `zip/src/index.css`.

## 1. Kolory i Tła (Background & Surface)

| Element Designu | Surowa Klasa / Hardcode (Zabronione) | Poprawna Klasa Tailwind | Opis / Zastosowanie |
| :--- | :--- | :--- | :--- |
| **Główne tło strony** | `bg-white`, `bg-slate-50` | `bg-background` | Najniższa warstwa, tło całej strony (jasne: czysta biel). |
| **Główny tekst** | `text-slate-900`, `text-black` | `text-foreground` | Standardowy tekst paragrafów i nagłówków. |
| **Warstwa powiększona (Karty, Panele)** | `bg-white`, `bg-gray-100` | `bg-card` | Karty wyróżnione na tle `background`. Używa `--card`. |
| **Tekst na kartach** | `text-slate-800` | `text-card-foreground`| Tekst wewnątrz komponentów z `bg-card`. |
| **Warstwa Popover / Dropdown** | `bg-white shado-xl` | `bg-popover` | Menu, dropdowny, wyskakujące okienka. |
| **Główny Kolor Akcentu (Marka)** | `bg-purple-600`, `bg-blue-600` | `bg-primary` | Główne przyciski (CTA), mocne wyróżnienia. |
| **Tekst na Akcencie** | `text-white` na `bg-blue-600` | `text-primary-foreground`| Tekst na elementach `bg-primary`. |
| **Drugorzędny Akcent / Tło** | `bg-gray-200`, `bg-slate-100` | `bg-secondary` | Drugorzędne przyciski, delikatne sekcje wyróżnione. |
| **Wyblakłe tło / Mute** | `bg-gray-50`, `bg-gray-100` | `bg-muted` | Wyblakłe tła, subtelne sekcje (często obok borderów). |
| **Wyblakły Tekst (Muted)** | `text-gray-500`, `text-slate-500`| `text-muted-foreground` | Opisy pomocnicze, sub-labele, wyciszone teksty. |
| **Krawędzie i linie** | `border-gray-200` | `border-border` | Standardowe obramowania (divs, karty). |
| **Bordery Inputs** | `border-gray-300` | `border-input` | Obramowania formularzy. |

## 2. Zaokrąglenia (Radiuses)
Wszystkie promienie bazują na zmiennej `--radius: 0.75rem` (12px w trybie bazowym). Żadnych `rounded-xl`, `rounded-full` (chyba że dla idealnych kół).

| Element Designu | Surowa Klasa (Zabronione) | Poprawna Klasa Tailwind | Faktyczna wartość bazowa |
| :--- | :--- | :--- | :--- |
| **Domyślne elementy UI (Karty)**| `rounded-xl`, `rounded-2xl` | `rounded-lg` lub `theme-radius-surface` | `0.75rem` (12px) |
| **Mniejsze elementy (Input)** | `rounded-lg` | `rounded-md` lub `theme-radius-control`| `0.75rem - 2px` (10px) |
| **Najmniejsze elementy (Badge)**| `rounded` | `rounded-sm` | `0.75rem - 4px` (8px) |
| **Zdjęcia / Media** | `rounded-2xl` | `theme-radius-media` | Stałe przypisanie dla obrazków. |

## 3. Typografia i Fonty
Aplikacja ma 3 zmapowane fronty (Poppins, Lora, Fira Code). Niedozwolone jest używanie klas `font-inter`, `font-sans` bez odpowiedniego mapowania. Do poszczególnych rodzajów tekstu używamy klas `utilities` zadeklarowanych w systemie.

| Skala / Rola | Surowa Klasa (Zabronione) | Poprawna Klasa Tailwind | Zastosowanie |
| :--- | :--- | :--- | :--- |
| **Główne Nagłówki (H1-H3)**| `text-4xl font-bold` | `theme-block-heading` | Tytuły sekcji, główne hasła na stronie (font-headline). |
| **Zwykły Tekst (Paragraph)**| `text-gray-600 text-lg` | `theme-block-copy` | Domyślne fonty paragrafów, opisy (font-body). |
| **Podtytuły (Lead)** | `text-xl font-medium` | `lead-copy` | Pogrubione paragrafy wstępne pod nagłówkiem. |
| **Odznaki (Badges)** | `text-xs uppercase bg-gray` | `theme-block-badge` | Małe odznaki, chipy na kartach i sekcjach (font-label). |
| **Małe Metadane (Data)** | `text-xs text-gray-500` | `theme-block-meta` | Daty, małe etykiety pod sekcjami (font-label). |
| **Rodzaj Fontu: Sans** | `font-sans` (domyślny) | `font-body`, `font-sans` | Używa `Poppins`. |
| **Rodzaj Fontu: Szeryf** | (brak) | `font-serif` | Używa `Lora`. Do cytatów lub elegantszych wstawek. |

## 4. Cienie i Głębia (Shadows)
Wygenerowany nowy system OKLCH definiuje subtelne, fioletowawo-przezroczyste cienie. Surowe cienie np. `shadow-sm` w Tailwindzie v3 mogły być czarne, tutaj są zintegrowane przez `@theme`.

| Typ głębi | Surowa Klasa | Poprawna Klasa Tailwind | Zastosowanie |
| :--- | :--- | :--- | :--- |
| **Karty zawartości** | `shadow` | `shadow-sm` | Podstawowy delikatny cień kart `.theme-block-card`. |
| **Elementy unoszące się** | `shadow-2xl` | `shadow-lg` lub `shadow-xl`| Modale, menu nawigacyjne nad innymi elementami. |

## 5. Rytm, Marginesy i Kontenery (Layout & Spacing)
Aby uniknąć chaotycznych rozstrzałów i braku wyrównania, korzystamy TYLKO ze zdefiniowanych wrapperów z gridu sekcyjnego.

| Element Układu | Błędne klasy `padding / margin` | Klasa Systemowa | Co to robi? |
| :--- | :--- | :--- | :--- |
| **Główny Wrapper Sekcji** | `px-4 py-8 max-w-7xl` | `theme-section-wrapper` | Centralizuje treść, nadaje wymiary max-width (96rem) dla desktopu! |
| **Wypełnienie (Padding) warstwy**| `py-20 px-8` | `theme-block-shell` | Daje konsekwentny pionowy (py-16 md:py-20) i poziomy padding wewnętrznym boxom sekcji. |
| **Margines strony dookoła** | `mx-8` | `page-margin` | Dodaje padding do responsywnych części strony, uniezależniając od kontenera. |
| **Odstęp Nagłówka od tekstu** | `mb-8` | `theme-block-header` | Margines dolny dla kontenera grupującego `theme-block-heading` i `theme-block-copy`. |

## 🚨 Jak postępować z każdym importowanym blokiem 🚨

Gdy wgrywamy nowy, surowy blok/komponent (np. z V0 lub surowego Shadcn):
1. **Uruchom zautomatyzowany skrypt adaptacyjny**. Zamiast ręcznie usuwać twarde kolory, promienie pikseli czy cienie, wklej kod do docelowego pliku (np. `src/components/sections/NowyBlok.tsx`) i uruchom w terminalu z poziomu folderu `zip`:
   ```bash
   npm run adapt-block src/components/sections/NowyBlok.tsx
   ```
   Skrypt automatycznie wymieni `bg-white` na `bg-background`/`bg-card`, znormalizuje cienie na `shadow-sm`, podepnie czcionki pod `font-body` oraz usunie twarde wartości `rounded-[28px]` zastępując je prawilnym systemowym `rounded-lg`.

2. **Dokończ adaptację kontenera (Layout / Margins)**: 
   Skrypt nie niszczy świadomie struktury bloków, by nie rozwalić ułożenia strony, dlatego musisz upewnić się, że główny wrapper sekcji używa Twoich semantycznych odstępów. Szablon kontenera zawsze musi mieć kształt:
   ```tsx
   <section className="theme-block-section">
     <div className="theme-section-wrapper theme-block-shell">
        <div className="theme-block-header">
           <h2 className="theme-block-heading">...</h2>
           <p className="theme-block-copy">...</p>
        </div>
        {/* Właściwa zawartość z elementami */}
     </div>
   </section>
   ```
3. Owalność promieni (gdy robisz manualne zmiany): Uważaj na narzucone `rounded-2xl` z importów React – zostaw adaptowanie skryptowi, a przy poprawkach trzymaj się wymogów CSS z tabeli powyżej.
