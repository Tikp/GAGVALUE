import { z } from "zod";

export const fruitSchema = z.object({
  id: z.string(),
  name: z.string(),
  baseValue: z.number().min(0),
});

export const mutationSchema = z.object({
  name: z.string().min(1, "Mutation name is required"),
  multiplier: z.number().min(1, "Multiplier must be at least 1"),
});

export const variantSchema = z.object({
  id: z.string(),
  name: z.string(),
  multiplier: z.number(),
});

export const calculationResultSchema = z.object({
  baseValue: z.number(),
  mutations: z.array(mutationSchema),
  variant: variantSchema.optional(),
  mutationTotal: z.number(),
  variantMultiplier: z.number(),
  finalValue: z.number(),
  valueIncrease: z.number(),
});

export type Fruit = z.infer<typeof fruitSchema>;
export type Mutation = z.infer<typeof mutationSchema>;
export type Variant = z.infer<typeof variantSchema>;
export type CalculationResult = z.infer<typeof calculationResultSchema>;

// Predefined fruits data
export const PREDEFINED_FRUITS: Fruit[] = [
  { id: "bone_blossom", name: "Bone Blossom", baseValue: 200000 },
  { id: "mushroom", name: "Mushroom", baseValue: 150000 },
  {id: "Test", name: "Jandel Blossom", baseValue: 1000000000 },
  { id: "beanstalk", name: "Beanstalk", baseValue: 28000},
  {id: "Burning Bud", name: "Burning Bud", baseValue: 70000},
  {id: "sugar apple", name: "Sugar Apple", baseValue: 48000},
  {id: "sunflower", name: "Sunflower", baseValue: 160000},
  { id: "golden_egg", name: "Golden Egg", baseValue: 250000},
  { id: "moon_blossom", name: "Moon Blossom", baseValue: 45000 },
];

// Predefined variants data
export const PREDEFINED_VARIANTS: Variant[] = [
  { id: "rainbow", name: "Rainbow", multiplier: 50 },
  { id: "gold", name: "Gold", multiplier: 20 },
  { id: "silver", name: "Silver", multiplier: 5 },
  { id: "normal", name: "Normal", multiplier: 1 },
];

// Predefined mutations data
export const PREDEFINED_MUTATIONS: Mutation[] = [
  { name: "Dawnbound", multiplier: 150 },
  { name: "Voidtouched", multiplier: 135 },
  { name: "Disco", multiplier: 125 },
  { name: "Celestial", multiplier: 120 },
  { name: "Paradisal", multiplier: 100 },
  { name: "Shocked", multiplier: 100 },
  { name: "Aurora", multiplier: 90 },
  { name: "Sundried", multiplier: 85 },
  { name: "Friendbound", multiplier: 70 },
  { name: "Ceramic", multiplier: 30 },
  { name: "Tempestuous", multiplier: 20 },
  { name: "Acidic", multiplier: 12 },
  { name: "Frozen", multiplier: 10 },
  { name: "Clay", multiplier: 5 },
  { name: "Verdant", multiplier: 5 },
  { name: "Bloodlit", multiplier: 5 },
  { name: "Twisted", multiplier: 5 },
  { name: "Drenched", multiplier: 5 },
  { name: "HoneyGlazed", multiplier: 5 },
  { name: "Cloudtouched", multiplier: 5 },
  { name: "Pollinated", multiplier: 3 },
  { name: "Sandy", multiplier: 3 },
  { name: "Wet", multiplier: 2 },
  { name: "Windstruck", multiplier: 2 },
  { name: "Moonlit", multiplier: 2 },
  { name: "Chilled", multiplier: 2 },
  { name: "Choc", multiplier: 2 },
];

// Mutation conflict rules - mutations that cannot exist together
export const MUTATION_CONFLICTS: Record<string, string[]> = {
  "Chilled": ["Frozen"],
  "Frozen": ["Chilled"],
  "Sandy": ["Wet"],
  "Wet": ["Sandy", "Clay"],
  "Clay": ["Wet", "Sandy"],
  "Twisted": ["Tempestuous"],
  "Tempestuous": ["Twisted"],
};
