import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";

import { CateringSection } from "./CateringSection";
import { ModernInterior } from "./ModernInterior";

test("live home CTA sections render a single anchor root with button styling", () => {
  const modernInteriorMarkup = renderToStaticMarkup(
    <ModernInterior
      buttonText="CZYTAJ WIĘCEJ"
      buttonLink="/o-restauracji"
      paragraphs={["Test akapitu"]}
      title="O restauracji"
    />,
  );

  assert.match(
    modernInteriorMarkup,
    /<a[^>]*href="\/o-restauracji"[^>]*>CZYTAJ WIĘCEJ<\/a>/,
  );
  assert.match(modernInteriorMarkup, /<a[^>]*class="[^"]*bg-foreground[^"]*text-white[^"]*"/);
  assert.doesNotMatch(modernInteriorMarkup, /<button/);

  const cateringMarkup = renderToStaticMarkup(
    <MemoryRouter>
      <CateringSection
        heading="Catering Wielkanocny"
        description="Test opisu"
        buttonText="ZAMÓW ONLINE"
        buttonHref="/catering-wielkanocny"
        images={[{ src: "/react/images/test.jpg", alt: "Test" }]}
      />
    </MemoryRouter>,
  );

  assert.match(
    cateringMarkup,
    /<a[^>]*href="\/catering-wielkanocny"[^>]*>ZAMÓW ONLINE<\/a>/,
  );
  assert.match(cateringMarkup, /<a[^>]*class="[^"]*bg-foreground[^"]*text-white[^"]*"/);
  assert.doesNotMatch(cateringMarkup, /<button/);
});