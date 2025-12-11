var recipes = [
    // Recipe 1
  {
    id: 1,
    title: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    image: "./images/Vegetable Curry.avif",
    rating: "4.9",
    reviews: "(512 reviews)",
    prepTime: "90 min",
    cookTime: "12 min",
    servings: "2 people",
    difficulty:"Easy",
    cuisin:"Asian",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach"
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread."
      
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "14g",
      carbs: "48g",
      fat: "16g",
      fiber: "12g",
      sodium: "480mg"
    },
    chefTips: [
      "Add vegetables in order of cooking time needed",
      " Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired"
    ]
  },
//  Recipe 2
{
    id: 2,
    title: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "./images/Classic Beef Burger.avif",
    rating: "4.6",
    reviews: "(421 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    difficulty:"Easy",
    cuisin:"Amirican",
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments"
     
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
      
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbs: "42g",
      fat: "35g",
      fiber: "2g",
      sodium: "920mg"
    },
    chefTips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      " Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor"
    ]
  },
// Recipe 3
{
    id: 3,
    title: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "./images/French Onion Soup.avif",
    rating: "4.7",
    reviews: "(267 reviews)",
    prepTime: "15 min",
    cookTime: "60 min",
    servings: "4 people",
    difficulty:"Intermediate",
    cuisin:"Mediterranean",

    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated"
     
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
      
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg"
    },
    chefTips: [
      "Patience is key - don't rush the onion caramelization",
      " Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning"
    ]
  },
//Recipe 4
{
    id: 4,
    title: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    image: "./images/Greek Moussaka.avif",
    rating: "4.8",
    reviews:"(267 reviews)",
    prepTime: "30 min",
    cookTime: "60 min",
    servings: "4 people",
    difficulty:"Intermediate",
    cuisin:"Mediterranean",

    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "Cinnamon and oregano",
      "Olive oil"
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving."
      
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "36g",
      carbs: "32g",
      fat: "32g",
      fiber: "8g",
      sodium: "820mg"
    },
    chefTips: [
      "Salt eggplant to remove bitterness",
      " Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving"
    ]
  },
// Recipe 5
{
    id:5,
    title: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    image: "./images/Honey Garlic Salmon.avif",
    rating: "4.9",
    reviews: "(187 reviews)",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    difficulty:"Easy",
    cuisin:"Seafood",

    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."
      
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "35g",
      carbs: "28g",
      fat: "14g",
      fiber: "0g",
      sodium: "720mg"
    },
    chefTips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      " Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal"
    ]
  },
  //Recipe 6
  {
    id:6,
    title: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: "./images/Honey Garlic Salmon.avif",
    rating: "4.5",
    reviews: "(324 reviews)",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "4 people",
    difficulty:"Easy",
    cuisin:"Asian",

    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated"
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles."
      
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      carbs: "18g",
      fat: "12g",
      fiber: "5g",
      sodium: "840mg"
    },
    chefTips: [
      "Cut all ingredients before starting to cook",
      " Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch"
    ]
  },
//  Recipe 7
 {
    id:7,
    title: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    image: "./images/BBQ Pulled Pork.avif",
    rating: "4.7",
    reviews: "(412 reviews)",
    prepTime: "15 min",
    cookTime: "240 min",
    servings: "4 people",
    difficulty:"Easy",
    cuisin:"American",

    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving"
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top."
      
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "48g",
      carbs: "52g",
      fat: "22g",
      fiber: "3g",
      sodium: "1180mg"
    },
    chefTips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months"
    ]
  },
//   Recipe 8
 {
    id:8,
    title: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    image: "./images/Caesar Salad.avif",
    rating: "4.4",
    reviews: "(198 reviews)",
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "2 people",
    difficulty:"Easy",
    cuisin:"Mediterranean",

    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper"
      
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper."
      
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "12g",
      carbs: "18g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg"
    },
    chefTips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve"
    ]
  },
// Recipe 9
 {
    id:9,
    title: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    image: "./images/Lasagna Bolognese.avif",
    rating: "4.9",
    reviews: "(478 reviews)",
    prepTime: "30 min",
    cookTime: "90 min",
    servings: "4 people",
    difficulty:"Intermediate",
    cuisin:"Italian",

    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil"
      
    ],
    instructions: [
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
      
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbs: "58g",
      fat: "28g",
      fiber: "6g",
      sodium: "920mg"
    },
    chefTips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions"
    ]
  },
//   Recipe 10
 {
    id:10,
    title: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    image: "./images/Thai Green.avif",
    rating: "4.7",
    reviews:"(312 reviews)",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    difficulty:"Intermediate",
    cuisin:"Asian",

    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
      
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice."
      
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbs: "22g",
      fat: "26g",
      fiber: "5g",
      sodium: "890mg"
    },
    chefTips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce"
    ]
  },
//   Recipe 11
 {
    id: 11,
    title: "Creamy Spaghetti",
    description: "Classic Italian pasta with creamy egg sauce and pancetta",
    image: "./images/Creamy Spaghetti.avif",
    rating: "4.8",
    reviews: "(410 reviews)",
    prepTime: "10 min",
    cookTime: "20 min",
    servings: "2 people",
    difficulty: "Easy",
    cuisin: "Italian",
    ingredients: [
      "200g spaghetti",
      "100g pancetta, diced",
      "2 large eggs",
      "50g grated Parmesan cheese",
      "2 cloves garlic, minced",
      "Salt and black pepper to taste",
      "Fresh parsley for garnish"
    ],
    instructions: [
      "Cook spaghetti according to package instructions.",
      "In a pan, sauté pancetta and garlic until crispy.",
      "Whisk eggs and Parmesan together in a bowl.",
      "Drain pasta and return to pot. Quickly stir in egg mixture.",
      "Add pancetta, season with salt and pepper, and toss well.",
      "Serve hot, garnished with fresh parsley."
    ],
    nutrition: {
      calories: "550 kcal",
      protein: "22g",
      carbs: "60g",
      fat: "25g",
      fiber: "3g",
      sodium: "700mg"
    },
    chefTips: [
      "Use room-temperature eggs to avoid curdling",
      "Reserve pasta water to adjust sauce consistency",
      "Serve immediately for best texture"
    ]
  },
// Recipe 12
 {
    id: 12,
    title: "Caprese Sandwich",
    description: "Quick and healthy mix of vegetables sautéed with soy sauce",
    image: "./images/Caprese Sandwich.avif",
    rating: "4.5",
    reviews: "(298 reviews)",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "3 people",
    difficulty: "Easy",
    cuisin: "Asian",
    ingredients: [
      "1 broccoli, florets",
      "1 red bell pepper, sliced",
      "1 yellow bell pepper, sliced",
      "100g snow peas",
      "2 carrots, sliced",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "1 teaspoon grated ginger",
      "2 cloves garlic, minced"
    ],
    instructions: [
      "Heat sesame oil in a wok over medium-high heat.",
      "Add garlic and ginger, sauté for 1 minute.",
      "Add all vegetables and stir-fry for 5-7 minutes.",
      "Pour soy sauce over vegetables and toss to coat.",
      "Cook until vegetables are tender-crisp.",
      "Serve hot with steamed rice or noodles."
    ],
    nutrition: {
      calories: "220 kcal",
      protein: "6g",
      carbs: "28g",
      fat: "10g",
      fiber: "7g",
      sodium: "450mg"
    },
    chefTips: [
      "Cut vegetables uniformly for even cooking",
      "Do not overcook to keep them crisp",
      "Add sesame seeds for extra flavor"
    ]
  },
// Recipe13
 {
    id: 13,
    title: "Shrimp Scampi",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    image: "./images/Shrimp Scampi.avif",
    rating: "4.9",
    reviews: "(512 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    difficulty: "Intermediate",
    cuisin: "Indian",
    ingredients: [
      "500g chicken breast, cubed",
      "200ml yogurt",
      "2 tablespoons tikka masala paste",
      "1 onion, chopped",
      "2 cloves garlic, minced",
      "1 can chopped tomatoes",
      "100ml cream",
      "Fresh coriander for garnish"
    ],
    instructions: [
      "Marinate chicken in yogurt and tikka masala paste for 30 minutes.",
      "Sauté onions and garlic until soft.",
      "Add chicken and cook until slightly browned.",
      "Add chopped tomatoes and simmer for 15 minutes.",
      "Stir in cream and cook for another 5 minutes.",
      "Garnish with fresh coriander and serve hot with naan or rice."
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "35g",
      carbs: "20g",
      fat: "28g",
      fiber: "4g",
      sodium: "750mg"
    },
    chefTips: [
      "Use full-fat yogurt for creamier texture",
      "Adjust spice level according to taste",
      "Serve with warm naan for best experience"
 ]
 }

]

function randomRecipe() {
 var randomIndex = Math.floor(Math.random() * recipes.length);
  var r = recipes[randomIndex];

  
  document.getElementById("recipeImage").src = r.image;

 
  document.getElementById("recipeTitle").textContent = r.title;
  document.getElementById("recipeDescription").textContent = r.description;


  document.getElementById("rating").textContent = r.rating;
  document.getElementById("reviews").textContent = r.reviews;
  document.getElementById("prepTime").textContent = r.prepTime;
  document.getElementById("cookTime").textContent = r.cookTime;
  document.getElementById("servings").textContent = r.servings;

 /////
  document.getElementById("recipeDifficulty").textContent = r.difficulty;
  document.getElementById("recipeCuisine").textContent = r.cuisin;

//   ingredients
  const ingBox = document.getElementById("ingredientsTab"); 
ingBox.innerHTML = ""; 
r.ingredients.forEach((ing, i) => {
  ingBox.innerHTML += `
    <div id="ingredient-${i + 1}" class="ingredient-item d-flex justify-content-start align-items-center gap-2 pb-2">
      <div class="ingredient-number d-flex justify-content-center align-items-center ">${i + 1}</div>
      <div class="ingredient-text text-muted fs-6">${ing}</div>
    </div>
  `;
});
// instructions
const insBox = document.getElementById("instructionsTab"); 
insBox.innerHTML = "";
r.instructions.forEach((step, i) => {
  insBox.innerHTML += `
    <div id="instruction-${i + 1}" class="insruction-item d-flex justify-content-start align-items-center gap-2 pb-3">
      <div class="insruction-number d-flex justify-content-center align-items-center ">${i + 1}</div>
      <div class="insruction-text text-muted">${step}</div>
    </div>
  `;
});

  // Nutrition
 document.getElementById("calories").textContent = r.nutrition.calories;
document.getElementById("protein").textContent = r.nutrition.protein;
document.getElementById("carbs").textContent = r.nutrition.carbs;
document.getElementById("fat").textContent = r.nutrition.fat;
document.getElementById("fiber").textContent = r.nutrition.fiber;
document.getElementById("sodium").textContent = r.nutrition.sodium;

// Chef Tib's
  const chefBox = document.getElementById("chefTab");
  chefBox.innerHTML = "";
  r.chefTips.forEach(tip => {
    chefBox.innerHTML += `
      <div class="mt-3">
        <div class="card-chef d-flex justify-content-start align-items-center gap-2 ">
          <i class="fa-solid fa-circle-check" style="color:#E17100;"></i>
          <p class="m-0 chef-paragraph">${tip}</p>
        </div>
      </div>
    `;
  });
}


















