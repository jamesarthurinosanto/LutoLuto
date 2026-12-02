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

export const SAMPLE_RECIPES = [
  { id: "tapsilog", categoryId: "breakfast", emoji: "🍳", title: "Tapsilog", description: "Sweet-cured beef tapa with garlic fried rice and a sunny-side-up egg." },
  { id: "longsilog", categoryId: "breakfast", emoji: "🌭", title: "Longsilog", description: "Garlicky sweet longganisa sausages served with sinangag and fried egg." },
  { id: "champorado", categoryId: "breakfast", emoji: "🍫", title: "Champorado", description: "Warm chocolate rice porridge, best topped with evaporated milk and tuyo." },

  { id: "sinigang", categoryId: "soups", emoji: "🍲", title: "Sinigang na Baboy", description: "Sour tamarind soup with pork, kangkong, radish and string beans." },
  { id: "tinola", categoryId: "soups", emoji: "🥣", title: "Tinola", description: "Ginger chicken soup with green papaya and malunggay leaves." },
  { id: "bulalo", categoryId: "soups", emoji: "🦴", title: "Bulalo", description: "Slow-simmered beef shank and bone marrow soup with corn and pechay." },

  { id: "adobong-baboy", categoryId: "pork", emoji: "🍖", title: "Adobong Baboy", description: "Pork braised in soy sauce, vinegar, garlic, bay leaves and peppercorns." },
  { id: "lechon-kawali", categoryId: "pork", emoji: "🥓", title: "Lechon Kawali", description: "Crispy deep-fried pork belly served with liver sauce or spiced vinegar." },
  { id: "sisig", categoryId: "pork", emoji: "🔥", title: "Sisig", description: "Sizzling chopped pork with onions, chili and calamansi on a hot plate." },

  { id: "chicken-adobo", categoryId: "chicken", emoji: "🍗", title: "Chicken Adobo", description: "The classic: chicken simmered in soy sauce, vinegar and lots of garlic." },
  { id: "chicken-inasal", categoryId: "chicken", emoji: "🍢", title: "Chicken Inasal", description: "Grilled chicken marinated in calamansi, lemongrass and annatto oil." },
  { id: "chicken-afritada", categoryId: "chicken", emoji: "🥘", title: "Chicken Afritada", description: "Chicken stewed in tomato sauce with potatoes, carrots and bell peppers." },

  { id: "kare-kare", categoryId: "beef", emoji: "🥜", title: "Kare-Kare", description: "Oxtail and vegetables in a rich peanut sauce, served with bagoong." },
  { id: "caldereta", categoryId: "beef", emoji: "🌶️", title: "Beef Caldereta", description: "Spicy beef stew with tomato sauce, liver spread, olives and cheese." },
  { id: "mechado", categoryId: "beef", emoji: "🍅", title: "Beef Mechado", description: "Larded beef braised in tomato sauce and soy sauce with potatoes." },

  { id: "ginataang-hipon", categoryId: "seafood", emoji: "🦐", title: "Ginataang Hipon", description: "Shrimp cooked in creamy coconut milk with squash and string beans." },
  { id: "daing-na-bangus", categoryId: "seafood", emoji: "🐟", title: "Daing na Bangus", description: "Milkfish marinated in vinegar and garlic, then fried until crisp." },
  { id: "kinilaw", categoryId: "seafood", emoji: "🐠", title: "Kinilaw", description: "Fresh fish cured in vinegar with ginger, onion, chili and cucumber." },

  { id: "pinakbet", categoryId: "vegetables", emoji: "🍆", title: "Pinakbet", description: "Ilocano vegetable stew of eggplant, okra, squash and ampalaya in bagoong." },
  { id: "laing", categoryId: "vegetables", emoji: "🥬", title: "Laing", description: "Dried taro leaves slow-cooked in coconut milk with chili and ginger." },
  { id: "ginisang-ampalaya", categoryId: "vegetables", emoji: "🥒", title: "Ginisang Ampalaya", description: "Bitter gourd sautéed with tomatoes, onions and scrambled egg." },

  { id: "pancit-canton", categoryId: "noodles", emoji: "🍜", title: "Pancit Canton", description: "Stir-fried egg noodles with pork, shrimp and mixed vegetables." },
  { id: "pancit-bihon", categoryId: "noodles", emoji: "🥢", title: "Pancit Bihon", description: "Thin rice noodles tossed with chicken, cabbage and carrots." },
  { id: "pancit-palabok", categoryId: "noodles", emoji: "🍤", title: "Pancit Palabok", description: "Rice noodles in shrimp sauce topped with chicharon, egg and tinapa." },

  { id: "leche-flan", categoryId: "desserts", emoji: "🍮", title: "Leche Flan", description: "Silky steamed custard of egg yolks and milk with caramel syrup." },
  { id: "halo-halo", categoryId: "desserts", emoji: "🍧", title: "Halo-Halo", description: "Shaved ice with sweet beans, fruits, leche flan, ube and evaporated milk." },
  { id: "turon", categoryId: "desserts", emoji: "🍌", title: "Turon", description: "Banana and jackfruit wrapped in spring roll wrapper, fried with caramel." },
];
