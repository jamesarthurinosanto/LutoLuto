// Sample data shown on first load (until there is a backend).

export const SAMPLE_USERS = [{ email: "demo@lutoluto.com", username: "demo" }];

export const SAMPLE_CATEGORIES = [
  { id: "breakfast", name: "Breakfast" },
  { id: "soups", name: "Soups" },
  { id: "pork", name: "Pork Dishes" },
  { id: "chicken", name: "Chicken Dishes" },
  { id: "beef", name: "Beef Dishes" },
  { id: "seafood", name: "Seafood" },
  { id: "vegetables", name: "Vegetables" },
  { id: "noodles", name: "Noodles" },
  { id: "desserts", name: "Desserts" },
];

export const SAMPLE_INGREDIENTS = [
  { id: "ampalaya", name: "Ampalaya" },
  { id: "banana", name: "Banana" },
  { id: "beef", name: "Beef" },
  { id: "cabbage", name: "Cabbage" },
  { id: "calamansi", name: "Calamansi" },
  { id: "chicken", name: "Chicken" },
  { id: "chili", name: "Chili" },
  { id: "chocolate", name: "Chocolate" },
  { id: "coconut-milk", name: "Coconut Milk" },
  { id: "corn", name: "Corn" },
  { id: "egg", name: "Egg" },
  { id: "eggplant", name: "Eggplant" },
  { id: "fish", name: "Fish" },
  { id: "garlic", name: "Garlic" },
  { id: "ginger", name: "Ginger" },
  { id: "jackfruit", name: "Jackfruit" },
  { id: "milk", name: "Milk" },
  { id: "noodles", name: "Noodles" },
  { id: "onion", name: "Onion" },
  { id: "papaya", name: "Papaya" },
  { id: "peanut", name: "Peanut" },
  { id: "pechay", name: "Pechay" },
  { id: "pork", name: "Pork" },
  { id: "potato", name: "Potato" },
  { id: "rice", name: "Rice" },
  { id: "shrimp", name: "Shrimp" },
  { id: "soy-sauce", name: "Soy Sauce" },
  { id: "squash", name: "Squash" },
  { id: "string-beans", name: "String Beans" },
  { id: "sugar", name: "Sugar" },
  { id: "tamarind", name: "Tamarind" },
  { id: "taro-leaves", name: "Taro Leaves" },
  { id: "tomato", name: "Tomato" },
  { id: "ube", name: "Ube" },
  { id: "vinegar", name: "Vinegar" },
];

export const SAMPLE_RECIPES = [
  { id: "tapsilog", categoryId: "breakfast", emoji: "🍳", title: "Tapsilog", description: "Sweet-cured beef tapa with garlic fried rice and a sunny-side-up egg.", ingredients: ["Beef", "Egg", "Garlic"] },
  { id: "longsilog", categoryId: "breakfast", emoji: "🌭", title: "Longsilog", description: "Garlicky sweet longganisa sausages served with sinangag and fried egg.", ingredients: ["Pork", "Egg", "Garlic"] },
  { id: "champorado", categoryId: "breakfast", emoji: "🍫", title: "Champorado", description: "Warm chocolate rice porridge, best topped with evaporated milk and tuyo.", ingredients: ["Rice", "Chocolate", "Milk"] },

  { id: "sinigang", categoryId: "soups", emoji: "🍲", title: "Sinigang na Baboy", description: "Sour tamarind soup with pork, kangkong, radish and string beans.", ingredients: ["Pork", "Tamarind", "String Beans"] },
  { id: "tinola", categoryId: "soups", emoji: "🥣", title: "Tinola", description: "Ginger chicken soup with green papaya and malunggay leaves.", ingredients: ["Chicken", "Ginger", "Papaya"] },
  { id: "bulalo", categoryId: "soups", emoji: "🦴", title: "Bulalo", description: "Slow-simmered beef shank and bone marrow soup with corn and pechay.", ingredients: ["Beef", "Corn", "Pechay"] },

  { id: "adobong-baboy", categoryId: "pork", emoji: "🍖", title: "Adobong Baboy", description: "Pork braised in soy sauce, vinegar, garlic, bay leaves and peppercorns.", ingredients: ["Pork", "Soy Sauce", "Vinegar"] },
  { id: "lechon-kawali", categoryId: "pork", emoji: "🥓", title: "Lechon Kawali", description: "Crispy deep-fried pork belly served with liver sauce or spiced vinegar.", ingredients: ["Pork", "Vinegar"] },
  { id: "sisig", categoryId: "pork", emoji: "🔥", title: "Sisig", description: "Sizzling chopped pork with onions, chili and calamansi on a hot plate.", ingredients: ["Pork", "Onion", "Chili"] },

  { id: "chicken-adobo", categoryId: "chicken", emoji: "🍗", title: "Chicken Adobo", description: "The classic: chicken simmered in soy sauce, vinegar and lots of garlic.", ingredients: ["Chicken", "Soy Sauce", "Vinegar"] },
  { id: "chicken-inasal", categoryId: "chicken", emoji: "🍢", title: "Chicken Inasal", description: "Grilled chicken marinated in calamansi, lemongrass and annatto oil.", ingredients: ["Chicken", "Calamansi", "Garlic"] },
  { id: "chicken-afritada", categoryId: "chicken", emoji: "🥘", title: "Chicken Afritada", description: "Chicken stewed in tomato sauce with potatoes, carrots and bell peppers.", ingredients: ["Chicken", "Tomato", "Potato"] },

  { id: "kare-kare", categoryId: "beef", emoji: "🥜", title: "Kare-Kare", description: "Oxtail and vegetables in a rich peanut sauce, served with bagoong.", ingredients: ["Beef", "Peanut", "Eggplant"] },
  { id: "caldereta", categoryId: "beef", emoji: "🌶️", title: "Beef Caldereta", description: "Spicy beef stew with tomato sauce, liver spread, olives and cheese.", ingredients: ["Beef", "Tomato", "Potato"] },
  { id: "mechado", categoryId: "beef", emoji: "🍅", title: "Beef Mechado", description: "Larded beef braised in tomato sauce and soy sauce with potatoes.", ingredients: ["Beef", "Tomato", "Soy Sauce"] },

  { id: "ginataang-hipon", categoryId: "seafood", emoji: "🦐", title: "Ginataang Hipon", description: "Shrimp cooked in creamy coconut milk with squash and string beans.", ingredients: ["Shrimp", "Coconut Milk", "Squash"] },
  { id: "daing-na-bangus", categoryId: "seafood", emoji: "🐟", title: "Daing na Bangus", description: "Milkfish marinated in vinegar and garlic, then fried until crisp.", ingredients: ["Fish", "Vinegar", "Garlic"] },
  { id: "kinilaw", categoryId: "seafood", emoji: "🐠", title: "Kinilaw", description: "Fresh fish cured in vinegar with ginger, onion, chili and cucumber.", ingredients: ["Fish", "Vinegar", "Ginger"] },

  { id: "pinakbet", categoryId: "vegetables", emoji: "🍆", title: "Pinakbet", description: "Ilocano vegetable stew of eggplant, okra, squash and ampalaya in bagoong.", ingredients: ["Eggplant", "Squash", "Ampalaya"] },
  { id: "laing", categoryId: "vegetables", emoji: "🥬", title: "Laing", description: "Dried taro leaves slow-cooked in coconut milk with chili and ginger.", ingredients: ["Taro Leaves", "Coconut Milk", "Chili"] },
  { id: "ginisang-ampalaya", categoryId: "vegetables", emoji: "🥒", title: "Ginisang Ampalaya", description: "Bitter gourd sautéed with tomatoes, onions and scrambled egg.", ingredients: ["Ampalaya", "Tomato", "Egg"] },

  { id: "pancit-canton", categoryId: "noodles", emoji: "🍜", title: "Pancit Canton", description: "Stir-fried egg noodles with pork, shrimp and mixed vegetables.", ingredients: ["Noodles", "Pork", "Shrimp"] },
  { id: "pancit-bihon", categoryId: "noodles", emoji: "🥢", title: "Pancit Bihon", description: "Thin rice noodles tossed with chicken, cabbage and carrots.", ingredients: ["Noodles", "Chicken", "Cabbage"] },
  { id: "pancit-palabok", categoryId: "noodles", emoji: "🍤", title: "Pancit Palabok", description: "Rice noodles in shrimp sauce topped with chicharon, egg and tinapa.", ingredients: ["Noodles", "Shrimp", "Egg"] },

  { id: "leche-flan", categoryId: "desserts", emoji: "🍮", title: "Leche Flan", description: "Silky steamed custard of egg yolks and milk with caramel syrup.", ingredients: ["Egg", "Milk", "Sugar"] },
  { id: "halo-halo", categoryId: "desserts", emoji: "🍧", title: "Halo-Halo", description: "Shaved ice with sweet beans, fruits, leche flan, ube and evaporated milk.", ingredients: ["Milk", "Ube", "Banana"] },
  { id: "turon", categoryId: "desserts", emoji: "🍌", title: "Turon", description: "Banana and jackfruit wrapped in spring roll wrapper, fried with caramel.", ingredients: ["Banana", "Jackfruit", "Sugar"] },
];

export const SAMPLE_RECIPE_DETAILS = [
  { id: "tapsilog", steps: ["Marinate beef tapa in soy sauce, garlic, and sugar for at least 30 minutes.", "Cook garlic fried rice (sinangag) in a pan with oil and minced garlic.", "Fry a sunny-side-up egg.", "Serve the beef tapa with garlic fried rice and the fried egg on the side."] },
  { id: "longsilog", steps: ["Cook the longganisa sausages in a pan until browned and cooked through.", "Prepare garlic fried rice (sinangag) in a separate pan.", "Fry a sunny-side-up egg.", "Serve the longganisa with garlic fried rice and the fried egg on the side."] },
  { id: "champorado", steps: ["In a pot, combine glutinous rice and water. Cook until the rice is soft.", "Add cocoa powder and sugar to the pot. Stir until well combined.", "Simmer for a few more minutes until the mixture thickens.", "Serve hot with evaporated milk and optional toppings like tuyo or dried fish."] },

  { id: "sinigang", steps: ["In a pot, bring water to a boil and add pork pieces. Simmer until tender.", "Add tamarind paste or fresh tamarind to the pot for the sour flavor.", "Add vegetables like kangkong, radish, and string beans. Cook until vegetables are tender.", "Season with fish sauce, salt, and pepper to taste. Serve hot."] },
  { id: "tinola", steps: ["In a pot, sauté garlic, ginger, and onions until fragrant.", "Add chicken pieces and cook until lightly browned.", "Pour in water or chicken broth and bring to a boil.", "Add green papaya and simmer until the chicken is cooked through.", "Add malunggay leaves and season with fish sauce, salt, and pepper. Serve hot."] },
  { id: "bulalo", steps: ["In a large pot, add beef shank and cover with water. Bring to a boil and skim off any impurities.", "Add corn on the cob, pechay, and other desired vegetables.", "Simmer for several hours until the meat is tender and the broth is flavorful.", "Season with salt and pepper to taste. Serve hot with rice."] },
  
  { id: "adobong-baboy", steps: ["In a pot, combine pork pieces, soy sauce, vinegar, garlic, bay leaves, and peppercorns. Marinate for at least 30 minutes.", "Cook the pork mixture over medium heat until the meat is tender and the sauce has thickened.", "Serve hot with steamed rice."] },
  { id: "lechon-kawali", steps: ["Boil pork belly in water with salt until tender. Remove and let it cool.", "Deep-fry the pork belly in hot oil until the skin is crispy and golden brown.", "Drain excess oil and slice the lechon kawali into serving pieces.", "Serve with liver sauce or spiced vinegar on the side."] },
  { id: "sisig", steps: ["Boil pork head and liver until tender. Chop into small pieces.", "Sauté onions and chili peppers in a pan.", "Add the chopped pork and liver to the pan and cook until crispy.", "Season with calamansi juice, soy sauce, and salt. Serve on a sizzling plate."] },
  
  { id: "chicken-adobo", steps: ["In a pot, combine chicken pieces, soy sauce, vinegar, garlic, bay leaves, and peppercorns. Marinate for at least 30 minutes.", "Cook the chicken mixture over medium heat until the meat is tender and the sauce has thickened.", "Serve hot with steamed rice."] },
  { id: "chicken-inasal", steps: ["Marinate chicken pieces in a mixture of calamansi juice, lemongrass, garlic, ginger, and annatto oil for at least 2 hours.", "Grill the marinated chicken over medium heat until cooked through and slightly charred.", "Serve with steamed rice and a side of vinegar dipping sauce."] },
  { id: "chicken-afritada", steps: ["In a pot, sauté garlic and onions until fragrant.", "Add chicken pieces and cook until lightly browned.", "Pour in tomato sauce and water, then add potatoes, carrots, and bell peppers.", "Simmer until the chicken is cooked through and the vegetables are tender.", "Season with salt and pepper to taste. Serve hot with rice."] },
  
  { id: "kare-kare", steps: ["In a pot, boil oxtail until tender. Remove and set aside.", "In a separate pan, sauté garlic and onions, then add peanut butter and ground roasted peanuts.", "Add the oxtail back to the pan along with vegetables like eggplant, string beans, and banana blossoms.", "Pour in water or beef broth and simmer until the sauce thickens.", "Serve hot with bagoong (fermented shrimp paste) on the side."] },
  { id: "caldereta", steps: ["In a pot, sauté garlic and onions until fragrant.", "Add beef chunks and cook until browned.", "Pour in tomato sauce, liver spread, and water. Simmer until the beef is tender.", "Add potatoes, carrots, bell peppers, and olives. Cook until the vegetables are tender.", "Season with salt, pepper, and chili flakes to taste. Serve hot with rice."] },
  { id: "mechado", steps: ["In a pot, marinate beef chunks in soy sauce, calamansi juice, and garlic for at least 30 minutes.", "Sear the beef in a pan until browned on all sides.", "In the same pot, sauté onions and garlic, then add tomato sauce and water.", "Add the seared beef back to the pot along with potatoes and carrots. Simmer until the beef is tender.", "Season with salt and pepper to taste. Serve hot with rice."] },
  
  { id: "ginataang-hipon", steps: ["In a pot, sauté garlic and onions until fragrant.", "Add shrimp and cook until they turn pink.", "Pour in coconut milk and bring to a simmer.", "Add squash and string beans, cooking until tender.", "Season with fish sauce, salt, and pepper to taste. Serve hot with rice."] },
  { id: "daing-na-bangus", steps: ["Marinate milkfish in vinegar, garlic, and salt for at least 30 minutes.", "Heat oil in a pan and fry the marinated milkfish until golden brown and crispy.", "Drain excess oil and serve hot with steamed rice and a side of vinegar dipping sauce."] },
  { id: "kinilaw", steps: ["In a bowl, combine fresh fish cubes with vinegar and let it sit for a few minutes.", "Add ginger, onions, chili peppers, and cucumber to the fish.", "Season with salt and pepper to taste.", "Serve chilled as an appetizer or side dish."] },
  
  { id: "pinakbet", steps: ["In a pan, sauté garlic and onions until fragrant.", "Add sliced vegetables like eggplant, okra, squash, and ampalaya.", "Pour in bagoong (fermented shrimp paste) and a little water. Simmer until the vegetables are tender.", "Serve hot as a main dish or side dish."] },
  { id: "laing", steps: ["In a pot, sauté garlic, onions, and ginger until fragrant.", "Add dried taro leaves and pour in coconut milk.", "Simmer until the leaves are tender and the sauce thickens.", "Season with salt and chili peppers to taste. Serve hot with steamed rice."] },
  { id: "ginisang-ampalaya", steps: ["In a pan, sauté garlic and onions until fragrant.", "Add sliced ampalaya (bitter gourd) and cook until slightly tender.", "Add tomatoes and continue cooking until the ampalaya is fully cooked.", "Push the vegetables to the side of the pan and scramble eggs in the empty space.", "Mix everything together and season with salt and pepper to taste. Serve hot with rice."] },
  
  { id: "pancit-canton", steps: ["In a wok or large pan, sauté garlic and onions until fragrant.", "Add sliced pork and shrimp, cooking until they are done.", "Add mixed vegetables like carrots, cabbage, and snow peas.", "Pour in soy sauce and a little water, then add the egg noodles.", "Toss everything together until the noodles are cooked and coated with sauce. Serve hot."] },
  { id: "pancit-bihon", steps: ["In a wok or large pan, sauté garlic and onions until fragrant.", "Add sliced chicken and cook until done.", "Add mixed vegetables like cabbage, carrots, and snow peas.", "Pour in soy sauce and a little water, then add the rice noodles.", "Toss everything together until the noodles are cooked and coated with sauce. Serve hot."] },
  { id: "pancit-palabok", steps: ["In a pot, cook the rice noodles according to package instructions. Drain and set aside.", "In a separate pan, sauté garlic and onions until fragrant.", "Add shrimp and cook until pink, then add shrimp sauce and water. Simmer until the sauce thickens.", "Pour the sauce over the cooked noodles and top with chicharon, boiled eggs, green onions, and tinapa flakes.", "Serve hot with calamansi on the side."] },
  
  { id: "leche-flan", steps: ["In a saucepan, melt sugar over low heat until it turns golden brown. Pour the caramel into a flan mold or individual ramekins.", "In a mixing bowl, whisk together egg yolks, condensed milk, evaporated milk, and vanilla extract until smooth.", "Pour the mixture over the caramel in the mold or ramekins.", "Place the mold or ramekins in a larger baking dish filled with hot water (water bath) and bake in a preheated oven at 350°F (175°C) for about 50-60 minutes or until set.", "Remove from the oven and let it cool to room temperature, then refrigerate for at least 2 hours before serving."] },
  { id: "halo-halo", steps: ["In a tall glass or bowl, layer sweetened beans, fruits, and jellies.", "Add shaved ice on top of the layered ingredients.", "Pour evaporated milk over the shaved ice.", "Top with leche flan, ube halaya, and a scoop of ice cream if desired.", "Serve immediately and mix before eating."] },
  { id: "turon", steps: ["Peel and slice bananas (preferably saba variety) and prepare jackfruit strips.", "Place a slice of banana and a strip of jackfruit on a spring roll wrapper.", "Roll the wrapper tightly around the filling and seal the edges with water.", "Heat oil in a pan and fry the wrapped turon until golden brown and crispy.", "Drain excess oil and sprinkle with sugar while still warm. Serve as a snack or dessert."] },

]