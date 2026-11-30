// app/data/recipes.ts
export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: ["pizza dough", "tomato sauce", "mozzarella cheese", "basil"],
    steps: [
      "Preheat the oven to 475°F (245°C).",
      "Roll out the pizza dough on a floured surface.",
      "Spread the tomato sauce evenly over the dough.",
      "Add torn mozzarella cheese.",
      "Bake for 12-15 minutes until the crust is golden brown."
    ]
  },
  {
    id: "paneer-tikka",
    title: "Paneer Tikka",
    emoji: "🧆",
    minutes: 40,
    difficulty: "Medium",
    cuisine: "Indian",
    ingredients: ["paneer", "yogurt", "spices"],
    steps: [
      "Marinate the paneer in yogurt and spices.",
      "Grill the marinated paneer until golden brown."
    ]
  },
  {
    id: "cold-brew-coffee",
    title: "Cold Brew Coffee",
    emoji: "☕",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "Drinks",
    ingredients: ["coffee beans", "water"],
    steps: [
      "Combine coffee beans and water in a container.",
      "Refrigerate for 12-24 hours.",
      "Strain the mixture to remove coffee grounds."
    ]
  },
  {
    id: "chhole puri",
    title: "Chhole Puri",
    emoji: "🥘",
    minutes: 30,
    difficulty: "Easy",
    cuisine: "Indian",
    ingredients: ["chhole", "puri", "onion", "tomato"],
    steps: [
      "Cook the chhole until tender.",
      "Prepare the puri by rolling out the dough.",
      "Fry the puri until golden brown.",
      "Serve the chhole with the puri and onion-tomato salad."
    ]
  },
  {
    id: "chocolate-cake",
    title: "Chocolate Cake",
    emoji: "🍰",
    minutes: 45,
    difficulty: "Medium",
    cuisine: "Dessert",
    ingredients: ["flour", "cocoa powder", "sugar", "eggs", "butter"],
    steps: [
      "Preheat the oven to 350°F (175°C).",
      "Mix all the dry ingredients in a bowl.",
      "Add the wet ingredients and mix until smooth.",
      "Pour the batter into a greased cake pan.",
      "Bake for 30-35 minutes until a toothpick inserted into the center comes out clean."
    ]
  },
  {
    id: "burger",
    title: "Burger",
    emoji: "🍔",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: ["bun", "patty", "lettuce", "tomato", "onion", "pickles"],
    steps: [
      "Preheat the grill or skillet.",
      "Place the patty on the grill and cook for 3-4 minutes on each side.",
      "Toast the bun halves.",
      "Assemble the burger with the cooked patty and desired toppings."
    ]
  },
  {
    id: "sushi",
    title: "Sushi",
    emoji: "🍣",
    minutes: 30,
    difficulty: "Medium",
    cuisine: "Japanese",
    ingredients: ["sushi rice", "nori", "fresh fish", "vegetables"],
    steps: [
      "Prepare the sushi rice according to package instructions.",
      "Place a sheet of nori on a bamboo mat.",
      "Spread the sushi rice evenly over the nori.",
      "Add fillings in a line down the center.",
      "Roll the sushi tightly using the bamboo mat."
    ]
  },
  {
    id: "pasta",
    title: "Pasta",
    emoji: "🍝",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: ["pasta", "tomato sauce", "garlic", "basil"],
    steps: [
      "Boil the pasta according to package instructions.",
      "In a pan, sauté garlic in olive oil until fragrant.",
      "Add the tomato sauce and simmer for 10 minutes.",
      "Toss the cooked pasta with the sauce and fresh basil."
    ]
  },
  {
    id: "tacos",
    title: "Tacos",
    emoji: "🌮",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Mexican",
    ingredients: ["tortillas", "ground beef", "lettuce", "tomato", "cheese"],
    steps: [
      "Cook the ground beef in a pan until browned.",
      "Warm the tortillas in a dry skillet.",
      "Assemble the tacos with the cooked beef and desired toppings."
    ]
  },
  {
    id: "ramen",
    title: "Ramen",
    emoji: "🍜",
    minutes: 30,
    difficulty: "Medium",
    cuisine: "Japanese",
    ingredients: ["ramen noodles", "broth", "egg", "pork belly", "vegetables"],
    steps: [
      "Prepare the broth by simmering pork bones and vegetables.",
      "Cook the ramen noodles according to package instructions.",
      "Boil the egg and slice it.",
      "Assemble the ramen with noodles, broth, and toppings."
    ]
  }
];
export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}