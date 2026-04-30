const fs = require("fs");
const path = require("path");

const dirs = [
  path.join(__dirname, "src/components/sections"),
  path.join(__dirname, "src/components/sections/home_new"),
  path.join(__dirname, "../for_blocks")
];

function normalizeRadiuses() {
  let totalUpdated = 0;
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir);
    for (const file of files) {
      if (file.endsWith(".tsx")) {
        const filePath = path.join(dir, file);
        const code = fs.readFileSync(filePath, "utf-8");

        let modified = code;

        // Zgodnie z DESIGN_SYSTEM_MAPPING.md zamieniamy ogromne warianty zaokrągleń (4xl, 3xl, 2xl, xl)
        // na spójny 'rounded-lg', który odnosi się do zmiennej --radius: 0.75rem.
        // Omijamy rounded-full, bo uzywany jest zazwyczaj do kół (avatary, przyciski akcji ikonek).

        modified = modified.replace(/\brounded-(4xl|3xl|2xl|xl)\b/g, "rounded-lg");
        
        // Opcjonalnie: Jeśli występuje gołe `rounded` nadpisujemy również do systemowego `rounded-md` lub `lg`.
        // Zostawiamy rounded-sm i rounded-md bo służą do drobnych badge'ów / formularzy.
        
        if (modified !== code) {
          fs.writeFileSync(filePath, modified, "utf-8");
          console.log(`Zaktualizowano promienie (radius) w: ${filePath}`);
          totalUpdated++;
        }
      }
    }
  }
  console.log(`\n================================`);
  console.log(`Gotowe! Zaktualizowano zaokrąglenia w ${totalUpdated} blokach.`);
  console.log(`Teraz duże karty korzystają z jednolitego systemowego 'rounded-lg'.`);
  console.log(`================================\n`);
}

normalizeRadiuses();