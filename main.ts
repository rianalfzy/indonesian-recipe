// Deterministic Indonesian recipe: Nasi Liwet Sunda.
// No network, randomness, clock, or input is used; the recipe never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `NASI LIWET SUNDA (West Javanese coconut rice with anchovies and aromatics)
Serves 4. Prep 15 minutes, cook 35 minutes.

INGREDIENTS
- 500 g jasmine rice, rinsed until the water runs mostly clear
- 700 ml thin coconut milk (or 200 ml thick coconut milk plus 500 ml water)
- 2 stalks lemongrass, white part only, bruised
- 3 Indonesian bay leaves (daun salam)
- 1 pandan leaf, knotted
- 1 tsp fine salt
- 1 tsp sugar
- 3 tbsp neutral cooking oil
- 6 shallots, thinly sliced
- 4 garlic cloves, thinly sliced
- 50 g small salted anchovies (teri medan), rinsed and drained
- 8 red bird's-eye chilies, left whole
- 1 large handful (about 30 g) lemon basil leaves (kemangi)

STEPS
1. Put the rinsed rice in a heavy pot with a tight lid. Add the coconut milk, lemongrass, bay leaves, pandan, salt, and sugar. Stir once.
2. Bring to a gentle boil over medium heat, stirring occasionally so the coconut milk does not split. When most liquid is absorbed and small craters appear, about 8-10 minutes, cover tightly.
3. Reduce to the lowest heat and steam 20 minutes without lifting the lid. Turn off the heat and rest, still covered, 10 minutes.
4. Meanwhile heat the oil in a small pan. Fry the anchovies 3-4 minutes until crisp and golden; lift out. In the same oil, fry shallots and garlic until pale gold, then add the whole chilies for 30 seconds.
5. Fluff the rice with a fork, removing lemongrass, bay leaves, and pandan. Fold in half the anchovies and the shallot-garlic-chili mixture with its fragrant oil.
6. Scatter the remaining crisp anchovies and kemangi over the top. Serve warm, traditionally with fried chicken, sambal, and fresh cucumber and tomato.

The result is rich, salty, and perfumed: coconut rice carrying lemongrass and salam, crisp teri in every few bites, and kemangi added at the end so it stays bright.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
