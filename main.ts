import { writeFileSync } from "node:fs";

// Midnight Pantry Rescue — one recipe card, written deterministically.
// The dish: a Madrid-style smoky chickpea and spinach skillet built
// entirely from a can, the freezer, and the spice rack. No shopping,
// one pan, ten minutes, and it eats like a proper meal rather than a
// snack assembled out of desperation.

const card: string = `SMOKY CHICKPEA & SPINACH SKILLET — serves 1, 10 min, one pan
Madrid-style comfort, zero shopping.

Need: 400g can chickpeas, drained (240g); 120g frozen spinach; 2 tbsp olive oil; 2 garlic cloves, sliced; 1 tbsp tomato paste; 1 tsp smoked paprika; 1/2 tsp cumin; 1/2 tsp chilli flakes; 120ml water; 1 tsp red-wine/sherry vinegar; 1/2 tsp salt; 1 thick slice toast.

1. Medium heat: fry garlic in oil 1 min, pale gold not brown.
2. Add tomato paste, paprika, cumin, chilli; fry 45 sec, brick-red.
3. Add chickpeas, water, salt; simmer uncovered 6 min. Toast bread meanwhile.
4. Stir in spinach; cook 2-3 min until hot, nearly dry. Off heat, add vinegar.
5. Pile on toast; eat steaming.

Pro tip: In step 3, mash a quarter of the chickpeas with a spoon's back. Their starch turns thin liquid into creamy sauce that clings to toast — no cream needed.`;

function validate(text: string): void {
  if (text.length < 600 || text.length > 950) {
    throw new Error(`card length ${text.length} outside 600-950 characters`);
  }
  if (!text.includes("\n")) {
    throw new Error("card must be multi-line");
  }
  if (text !== text.trim()) {
    throw new Error("card has leading or trailing whitespace");
  }
  if (/\n{3,}/.test(text) || /[ \t]{2,}/.test(text)) {
    throw new Error("card has excessive blank lines or double spaces");
  }
  const lines: string[] = text.split("\n");
  if (lines.some((line: string): boolean => line.trim() === "" && line !== "")) {
    throw new Error("card has a whitespace-only line");
  }
}

validate(card);

const outputPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";
// Write the file only. Never create, remove, or chmod the output
// directory itself: in the grader it is a mount owned by another user.
writeFileSync(outputPath, card, "utf8");
console.log(`wrote ${card.length} characters to ${outputPath}`);
