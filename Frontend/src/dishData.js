
const catalog = `
@India|V|Paneer Dishes
Paneer Butter Masala|Paneer,Tomato,Butter,Cream,Cashews|L|Creamy,Buttery,Rich|Curry
Palak Paneer|Paneer,Spinach,Garlic,Onion,Cream|L|Earthy,Creamy,Savoury|Curry
Kadai Paneer|Paneer,Bell Peppers,Onion,Tomato,Chilli|H|Spicy,Tangy,Aromatic|Curry
Shahi Paneer|Paneer,Cream,Cashews,Cardamom|L|Rich,Creamy,Sweet|Curry
Paneer Tikka|Paneer,Yogurt,Bell Peppers,Lemon|M|Smoky,Tangy,Spicy|Grilled
@India|V|Rice & Biryani
Vegetable Biryani|Rice,Carrot,Peas,Potato,Mint|M|Aromatic,Spiced|Steamed
Peas Pulao|Rice,Peas,Cumin,Ghee|L|Buttery,Aromatic|Simmered
Lemon Rice|Rice,Lemon,Peanuts,Turmeric|M|Tangy,Nutty|Stir-fried
Curd Rice|Rice,Yogurt,Mustard Seeds|L|Creamy,Tangy|Mixed
Tamarind Rice|Rice,Tamarind,Peanuts,Chilli|M|Tangy,Spicy|Stir-fried
@India|V|Dal & Curries
Dal Makhani|Black Lentils,Butter,Cream,Tomato|L|Creamy,Rich|Simmered
Chana Masala|Chickpeas,Tomato,Onion,Spices|M|Tangy,Spicy|Curry
Rajma|Kidney Beans,Tomato,Garlic|M|Earthy,Rich|Curry
Dal Tadka|Lentils,Cumin,Garlic,Ghee|M|Earthy,Aromatic|Simmered
Aloo Gobi|Potato,Cauliflower,Turmeric|M|Earthy,Spiced|Sauteed
@India|V|Indian Breads
Butter Naan|Flour,Yogurt,Yeast,Butter|L|Buttery,Soft|Baked
Garlic Naan|Flour,Yogurt,Garlic,Butter|L|Garlicky,Buttery|Baked
Tandoori Roti|Wheat Flour,Water,Salt|L|Toasty,Earthy|Baked
Aloo Paratha|Wheat Flour,Potato,Cumin,Ghee|M|Buttery,Spiced|Pan-fried
Methi Thepla|Wheat Flour,Fenugreek,Yogurt|M|Earthy,Aromatic|Pan-fried
@India|V|Snacks & Street Food
Aloo Samosa|Potato,Peas,Flour,Spices|M|Crispy,Spicy|Fried
Pani Puri|Semolina,Potato,Mint,Tamarind|H|Tangy,Spicy,Crispy|Assembled
Pav Bhaji|Potato,Peas,Tomato,Butter,Egg-free Buns|M|Buttery,Tangy|Simmered
Dhokla|Chickpea Flour,Lemon,Mustard Seeds|L|Soft,Tangy|Steamed
Masala Dosa|Rice,Black Gram,Potato,Onion|M|Crispy,Savoury|Pan-fried
@India|V|Desserts
Gulab Jamun|Milk Solids,Sugar,Cardamom|L|Sweet,Rich|Fried
Rasgulla|Chhena,Sugar,Water|L|Sweet,Soft|Poached
Rice Kheer|Rice,Milk,Sugar,Almonds|L|Creamy,Sweet,Nutty|Simmered
Gajar Halwa|Carrot,Milk,Ghee,Sugar|L|Sweet,Buttery|Simmered
Jalebi|Flour,Yogurt,Sugar,Oil|L|Sweet,Crispy|Fried
@India|N|Chicken Dishes
Butter Chicken|Chicken,Tomato,Butter,Cream|L|Creamy,Buttery|Curry
Chicken Tikka Masala|Chicken,Yogurt,Tomato,Spices|M|Smoky,Tangy|Curry
Chicken Chettinad|Chicken,Coconut,Pepper,Curry Leaves|H|Spicy,Aromatic|Curry
Kadai Chicken|Chicken,Bell Peppers,Tomato,Chilli|H|Spicy,Tangy|Curry
Chicken Korma|Chicken,Yogurt,Cashews,Onion|L|Creamy,Rich|Curry
@India|N|Mutton Dishes
Mutton Rogan Josh|Goat Meat,Yogurt,Fennel,Chilli|M|Aromatic,Rich|Braised
Mutton Korma|Goat Meat,Yogurt,Cashews|L|Creamy,Rich|Braised
Mutton Sukka|Goat Meat,Coconut,Chilli|H|Spicy,Nutty|Sauteed
Mutton Keema|Minced Goat,Peas,Tomato|M|Spiced,Savoury|Sauteed
Laal Maas|Goat Meat,Red Chilli,Garlic,Yogurt|H|Spicy,Rich|Curry
@India|N|Fish & Seafood
Goan Fish Curry|Fish,Coconut,Tamarind,Chilli|M|Tangy,Creamy|Curry
Kerala Prawn Curry|Prawns,Coconut Milk,Curry Leaves|M|Creamy,Aromatic|Curry
Bengali Mustard Fish|Fish,Mustard,Green Chilli|H|Pungent,Spicy|Steamed
Amritsari Fish Fry|Fish,Chickpea Flour,Lemon|M|Crispy,Tangy|Fried
Tawa Prawns|Prawns,Garlic,Lemon,Chilli|H|Garlicky,Spicy|Pan-fried
@India|N|Egg Dishes
Egg Curry|Eggs,Tomato,Onion,Spices|M|Tangy,Spiced|Curry
Egg Bhurji|Eggs,Onion,Tomato,Chilli|M|Spicy,Soft|Scrambled
Kerala Egg Roast|Eggs,Onion,Curry Leaves|M|Spiced,Savoury|Sauteed
Masala Omelette|Eggs,Onion,Chilli,Coriander|M|Spicy,Soft|Pan-fried
Egg Masala Dosa|Rice,Black Gram,Eggs,Potato|M|Crispy,Spiced|Pan-fried
@India|N|Non-Veg Biryani
Hyderabadi Chicken Biryani|Chicken,Basmati Rice,Mint,Yogurt|H|Spicy,Aromatic|Steamed
Lucknowi Mutton Biryani|Goat Meat,Rice,Ghee,Cardamom|L|Rich,Aromatic|Steamed
Kolkata Chicken Biryani|Chicken,Rice,Potato,Saffron|L|Buttery,Aromatic|Steamed
Egg Biryani|Eggs,Rice,Mint,Onion|M|Spiced,Aromatic|Steamed
Prawn Biryani|Prawns,Rice,Lemon,Mint|M|Tangy,Spicy|Steamed
@India|N|Kebabs & Grills
Tandoori Chicken|Chicken,Yogurt,Lemon,Chilli|H|Smoky,Spicy|Grilled
Chicken Seekh Kebab|Minced Chicken,Onion,Coriander|M|Smoky,Spiced|Grilled
Mutton Seekh Kebab|Minced Goat,Garlic,Cumin|M|Smoky,Rich|Grilled
Malai Chicken Tikka|Chicken,Cream,Yogurt|L|Creamy,Smoky|Grilled
Tandoori Fish Tikka|Fish,Yogurt,Lemon,Spices|M|Smoky,Tangy|Grilled
@Italy|V|Vegetarian Pizza
Margherita Pizza|Egg-free Dough,Tomato,Vegetarian Mozzarella,Basil|L|Cheesy,Fresh|Baked
Marinara Pizza|Egg-free Dough,Tomato,Garlic,Oregano|L|Tangy,Garlicky|Baked
Garden Vegetable Pizza|Egg-free Dough,Zucchini,Peppers,Vegetarian Cheese|L|Fresh,Cheesy|Baked
Mushroom Pizza|Egg-free Dough,Mushrooms,Vegetarian Cheese|L|Earthy,Cheesy|Baked
Four Cheese Vegetarian Pizza|Egg-free Dough,Vegetarian Mozzarella,Vegetarian Ricotta,Vegetarian Fontina,Vegetarian Gouda|L|Rich,Cheesy|Baked
@Italy|V|Egg-Free Pasta
Penne Arrabbiata|Egg-free Penne,Tomato,Garlic,Chilli|H|Spicy,Tangy|Simmered
Spaghetti Aglio e Olio|Egg-free Spaghetti,Garlic,Olive Oil|M|Garlicky,Aromatic|Tossed
Pasta al Pomodoro|Egg-free Pasta,Tomato,Basil|L|Fresh,Tangy|Simmered
Vegetarian Pesto Pasta|Egg-free Pasta,Basil,Pine Nuts,Vegetarian Cheese|L|Herby,Nutty|Tossed
Pasta alla Norma|Egg-free Pasta,Eggplant,Tomato,Vegetarian Ricotta|L|Earthy,Tangy|Tossed
@Italy|V|Risotto
Mushroom Risotto|Rice,Mushrooms,Vegetable Stock,Butter|L|Creamy,Earthy|Simmered
Saffron Risotto|Rice,Saffron,Vegetable Stock,Butter|L|Aromatic,Rich|Simmered
Pumpkin Risotto|Rice,Pumpkin,Vegetable Stock,Sage|L|Sweet,Creamy|Simmered
Asparagus Risotto|Rice,Asparagus,Vegetable Stock,Lemon|L|Fresh,Tangy|Simmered
Pea Risotto|Rice,Peas,Vegetable Stock,Vegetarian Cheese|L|Creamy,Sweet|Simmered
@Italy|V|Soups & Salads
Vegetarian Minestrone|Beans,Carrot,Zucchini,Vegetable Stock|L|Earthy,Savoury|Simmered
Caprese Salad|Tomato,Vegetarian Mozzarella,Basil|L|Fresh,Cheesy|Assembled
Panzanella|Egg-free Bread,Tomato,Cucumber,Olive Oil|L|Fresh,Tangy|Assembled
Ribollita|Beans,Kale,Vegetable Stock,Egg-free Bread|L|Earthy,Rich|Simmered
Fennel Orange Salad|Fennel,Orange,Olive Oil|L|Fresh,Citrusy|Assembled
@Italy|V|Italian Breads
Rosemary Focaccia|Flour,Yeast,Olive Oil,Rosemary|L|Herby,Toasty|Baked
Tomato Bruschetta|Egg-free Bread,Tomato,Garlic,Basil|L|Fresh,Garlicky|Grilled
Ciabatta|Flour,Yeast,Water,Salt|L|Toasty,Crispy|Baked
Garlic Crostini|Egg-free Bread,Garlic,Olive Oil|L|Crispy,Garlicky|Baked
Olive Focaccia|Flour,Yeast,Olives,Olive Oil|L|Salty,Herby|Baked
@Italy|V|Egg-Free Desserts
Lemon Granita|Lemon,Water,Sugar|L|Sweet,Tangy|Frozen
Strawberry Sorbetto|Strawberries,Sugar,Lemon|L|Fruity,Sweet|Frozen
Egg-Free Pistachio Gelato|Milk,Cream,Pistachios,Sugar|L|Creamy,Nutty|Frozen
Agar Panna Cotta|Cream,Milk,Vanilla,Agar|L|Creamy,Sweet|Chilled
Egg-Free Apple Crostata|Flour,Butter,Apple,Cinnamon|L|Buttery,Fruity|Baked
@Italy|N|Meat Pizza
Pepperoni Pizza|Pizza Dough,Tomato,Mozzarella,Pepperoni|M|Spiced,Cheesy|Baked
Prosciutto Pizza|Pizza Dough,Tomato,Mozzarella,Prosciutto|L|Salty,Cheesy|Baked
Sausage Pizza|Pizza Dough,Sausage,Peppers,Cheese|M|Spiced,Rich|Baked
Diavola Pizza|Pizza Dough,Spicy Salami,Mozzarella|H|Spicy,Cheesy|Baked
Chicken Pesto Pizza|Pizza Dough,Chicken,Basil,Cheese|L|Herby,Cheesy|Baked
@Italy|N|Meat & Seafood Pasta
Spaghetti Bolognese|Spaghetti,Beef,Tomato,Onion|L|Rich,Savoury|Simmered
Spaghetti alle Vongole|Spaghetti,Clams,Garlic,Olive Oil|L|Briny,Garlicky|Tossed
Spaghetti Carbonara|Spaghetti,Eggs,Guanciale,Pecorino|L|Creamy,Salty|Tossed
Beef Lasagna|Pasta Sheets,Beef,Tomato,Cheese|L|Rich,Cheesy|Baked
Prawn Linguine|Linguine,Prawns,Garlic,Tomato|M|Tangy,Briny|Tossed
@Italy|N|Chicken Dishes
Chicken Piccata|Chicken,Lemon,Capers,Butter|L|Tangy,Buttery|Pan-fried
Chicken Cacciatore|Chicken,Tomato,Peppers,Herbs|L|Tangy,Herby|Braised
Chicken Milanese|Chicken,Eggs,Breadcrumbs|L|Crispy,Savoury|Fried
Chicken Saltimbocca|Chicken,Prosciutto,Sage,Butter|L|Salty,Herby|Pan-fried
Rosemary Roast Chicken|Chicken,Rosemary,Garlic,Lemon|L|Herby,Garlicky|Roasted
@Italy|N|Seafood
Fritto Misto di Mare|Calamari,Prawns,Flour,Lemon|L|Crispy,Briny|Fried
Acqua Pazza Fish|Fish,Tomato,Garlic,Parsley|L|Fresh,Tangy|Poached
Grilled Calamari|Squid,Lemon,Garlic|L|Smoky,Briny|Grilled
Seafood Risotto|Rice,Prawns,Mussels,Seafood Stock|L|Creamy,Briny|Simmered
Sicilian Tuna Steaks|Tuna,Capers,Tomato,Lemon|L|Tangy,Salty|Pan-fried
@Italy|N|Meat Dishes
Ossobuco|Veal,Carrot,Celery,Stock|L|Rich,Earthy|Braised
Polpette al Sugo|Beef,Eggs,Breadcrumbs,Tomato|L|Tangy,Rich|Simmered
Bistecca alla Fiorentina|Beef,Olive Oil,Salt|L|Smoky,Rich|Grilled
Porchetta|Pork,Fennel,Garlic,Rosemary|L|Crispy,Herby|Roasted
Salsiccia e Peperoni|Pork Sausage,Peppers,Onion|M|Sweet,Spiced|Sauteed
@Italy|N|Egg-Based Dishes
Spinach Frittata|Eggs,Spinach,Cheese|L|Cheesy,Earthy|Baked
Potato Frittata|Eggs,Potato,Onion|L|Soft,Buttery|Pan-fried
Uova in Purgatorio|Eggs,Tomato,Garlic,Chilli|M|Tangy,Spicy|Poached
Traditional Tiramisu|Eggs,Mascarpone,Coffee,Cocoa,Egg Biscuits|L|Creamy,Sweet|Chilled
Zabaglione|Egg Yolks,Sugar,Marsala|L|Sweet,Creamy|Whipped
@South Korea|V|Vegetable Rice Bowls
Egg-Free Vegetable Bibimbap|Rice,Spinach,Carrot,Vegetarian Gochujang|M|Spicy,Fresh|Mixed
Tofu Bibimbap|Rice,Tofu,Zucchini,Vegetarian Gochujang|M|Spiced,Earthy|Mixed
Mushroom Dolsot Rice|Rice,Mushrooms,Spinach,Sesame Oil|M|Earthy,Toasty|Grilled
Vegetable Gimbap|Rice,Seaweed,Carrot,Cucumber|L|Fresh,Tangy|Rolled
Vegetarian Kimchi Fried Rice|Rice,Fish-free Kimchi,Onion|H|Tangy,Spicy|Stir-fried
@South Korea|V|Vegetarian Noodles
Vegetable Japchae|Sweet Potato Noodles,Carrot,Spinach,Soy Sauce|L|Sweet,Earthy|Stir-fried
Vegetarian Bibim Guksu|Egg-free Noodles,Cucumber,Vegetarian Gochujang|H|Tangy,Spicy|Mixed
Vegetarian Jajangmyeon|Egg-free Noodles,Vegetarian Black Bean Paste,Tofu|L|Rich,Earthy|Simmered
Vegetable Kalguksu|Egg-free Noodles,Vegetable Stock,Zucchini|L|Soft,Savoury|Simmered
Sesame Soba Korean-Style|Egg-free Buckwheat Noodles,Sesame,Cucumber|L|Nutty,Fresh|Mixed
@South Korea|V|Tofu Dishes
Vegetarian Dubu Jorim|Tofu,Soy Sauce,Garlic,Chilli|M|Spicy,Garlicky|Braised
Dubu Buchim|Tofu,Soy Sauce,Sesame Oil|L|Nutty,Crispy|Pan-fried
Tofu Mushroom Stir-Fry|Tofu,Mushrooms,Garlic,Soy Sauce|L|Earthy,Savoury|Stir-fried
Spicy Gochujang Tofu|Tofu,Vegetarian Gochujang,Garlic|H|Spicy,Sweet|Pan-fried
Vegetarian Dubu Kimchi|Tofu,Fish-free Kimchi,Onion|M|Tangy,Spicy|Sauteed
@South Korea|V|Vegetable Pancakes
Egg-Free Yachaejeon|Flour,Zucchini,Carrot,Scallion|L|Crispy,Fresh|Pan-fried
Egg-Free Pajeon|Flour,Scallion,Water,Oil|L|Crispy,Herby|Pan-fried
Vegetarian Kimchijeon|Flour,Fish-free Kimchi,Water|H|Tangy,Crispy|Pan-fried
Gamjajeon|Potato,Potato Starch,Oil|L|Crispy,Earthy|Pan-fried
Egg-Free Chive Jeon|Garlic Chives,Flour,Water|L|Garlicky,Crispy|Pan-fried
@South Korea|V|Vegetarian Soups
Vegetarian Doenjang Jjigae|Vegetarian Doenjang,Tofu,Vegetable Stock|M|Earthy,Rich|Simmered
Vegetarian Sundubu Jjigae|Soft Tofu,Mushrooms,Vegetable Stock,Chilli|H|Spicy,Soft|Simmered
Vegetarian Miyeok Guk|Seaweed,Vegetable Stock,Sesame Oil|L|Briny,Delicate|Simmered
Kongnamul Guk Vegetarian|Bean Sprouts,Vegetable Stock,Garlic|L|Fresh,Delicate|Simmered
Vegetarian Kimchi Jjigae|Fish-free Kimchi,Tofu,Vegetable Stock|H|Tangy,Spicy|Simmered
@South Korea|V|Rice Cakes
Vegetarian Tteokbokki|Rice Cakes,Vegetarian Gochujang,Vegetable Stock|H|Spicy,Chewy|Simmered
Vegetarian Gungjung Tteokbokki|Rice Cakes,Mushrooms,Carrot,Soy Sauce|L|Sweet,Chewy|Stir-fried
Injeolmi|Glutinous Rice Flour,Soybean Powder,Sugar|L|Sweet,Nutty|Steamed
Songpyeon|Rice Flour,Sesame Seeds,Sugar|L|Sweet,Chewy|Steamed
Grilled Cheese Rice Cakes|Rice Cakes,Vegetarian Cheese,Sesame|L|Cheesy,Toasty|Grilled
@South Korea|N|Korean Fried Chicken
Yangnyeom Chicken|Chicken,Flour,Gochujang,Garlic|H|Spicy,Crispy|Fried
Soy Garlic Chicken|Chicken,Flour,Soy Sauce,Garlic|L|Sweet,Garlicky|Fried
Korean Hot Chicken|Chicken,Starch,Chilli,Gochujang|H|Spicy,Crispy|Fried
Honey Butter Chicken|Chicken,Flour,Honey,Butter|L|Buttery,Sweet|Fried
Dakgangjeong|Chicken,Potato Starch,Gochujang,Syrup|M|Sweet,Spicy|Fried
@South Korea|N|Korean BBQ
Beef Bulgogi|Beef,Soy Sauce,Pear,Garlic|L|Sweet,Smoky|Grilled
Galbi|Beef Ribs,Soy Sauce,Pear,Garlic|L|Smoky,Rich|Grilled
Samgyeopsal|Pork Belly,Lettuce,Garlic|L|Rich,Smoky|Grilled
Spicy Pork Bulgogi|Pork,Gochujang,Garlic,Ginger|H|Spicy,Smoky|Grilled
Dak Galbi|Chicken,Cabbage,Sweet Potato,Gochujang|H|Spicy,Sweet|Stir-fried
@South Korea|N|Seafood Dishes
Haemul Pajeon|Shrimp,Squid,Scallion,Eggs,Flour|L|Briny,Crispy|Pan-fried
Ojingeo Bokkeum|Squid,Onion,Gochujang|H|Spicy,Briny|Stir-fried
Godeungeo Gui|Mackerel,Salt,Lemon|L|Smoky,Briny|Grilled
Spicy Braised Fish|Fish,Radish,Chilli,Soy Sauce|H|Spicy,Savoury|Braised
Seafood Sundubu Jjigae|Tofu,Clams,Prawns,Seafood Stock|H|Spicy,Briny|Simmered
@South Korea|N|Meat Rice Bowls
Beef Bibimbap|Rice,Beef,Eggs,Spinach,Gochujang|M|Spicy,Savoury|Mixed
Bulgogi Deopbap|Rice,Beef,Soy Sauce,Onion|L|Sweet,Rich|Assembled
Spicy Pork Rice Bowl|Rice,Pork,Gochujang,Onion|H|Spicy,Sweet|Stir-fried
Chicken Kimchi Rice|Rice,Chicken,Kimchi,Eggs|M|Tangy,Spicy|Stir-fried
Tuna Gimbap|Rice,Tuna,Seaweed,Mayonnaise|L|Creamy,Briny|Rolled
@South Korea|N|Meat & Seafood Noodles
Beef Japchae|Glass Noodles,Beef,Spinach,Soy Sauce|L|Sweet,Savoury|Stir-fried
Jjamppong|Noodles,Seafood,Cabbage,Chilli|H|Spicy,Briny|Simmered
Pork Jajangmyeon|Noodles,Pork,Black Bean Paste|L|Rich,Earthy|Simmered
Chicken Kalguksu|Noodles,Chicken,Chicken Stock|L|Delicate,Savoury|Simmered
Beef Naengmyeon|Buckwheat Noodles,Beef Stock,Beef,Cucumber|L|Tangy,Fresh|Chilled
@South Korea|N|Egg Dishes
Gyeran Jjim|Eggs,Water,Scallion|L|Soft,Delicate|Steamed
Gyeran Mari|Eggs,Carrot,Scallion|L|Soft,Savoury|Pan-fried
Mayak Eggs|Eggs,Soy Sauce,Chilli,Sugar|M|Sweet,Spicy|Marinated
Gyeran Bbang|Eggs,Flour,Milk,Butter|L|Sweet,Buttery|Baked
Egg Rice Bowl|Rice,Eggs,Soy Sauce,Sesame Oil|L|Nutty,Savoury|Assembled
@USA|V|Vegetarian Burgers
Black Bean Burger|Black Beans,Oats,Onion,Egg-free Bun|M|Earthy,Spiced|Grilled
Portobello Burger|Mushroom,Lettuce,Tomato,Egg-free Bun|L|Earthy,Smoky|Grilled
Chickpea Burger|Chickpeas,Oats,Yogurt,Egg-free Bun|L|Creamy,Herby|Pan-fried
Sweet Potato Burger|Sweet Potato,Beans,Oats,Egg-free Bun|L|Sweet,Earthy|Grilled
Vegetarian Cheeseburger|Vegetarian Patty,Vegetarian Cheese,Egg-free Bun|L|Cheesy,Tangy|Grilled
@USA|V|Vegetarian Sandwiches
Grilled Cheese Sandwich|Egg-free Bread,Vegetarian Cheddar,Butter|L|Buttery,Cheesy|Grilled
Peanut Butter and Jelly|Egg-free Bread,Peanut Butter,Jam|L|Sweet,Nutty|Assembled
Avocado Veggie Sandwich|Egg-free Bread,Avocado,Tomato,Lettuce|L|Fresh,Creamy|Assembled
Vegetarian Mushroom Melt|Egg-free Bread,Mushrooms,Vegetarian Cheese|L|Earthy,Cheesy|Grilled
Roasted Pepper Sandwich|Egg-free Bread,Peppers,Hummus|L|Sweet,Smoky|Assembled
@USA|V|Mac & Cheese
Classic Vegetarian Mac and Cheese|Egg-free Macaroni,Vegetarian Cheddar,Milk,Butter|L|Creamy,Cheesy|Baked
Broccoli Mac and Cheese|Egg-free Macaroni,Broccoli,Vegetarian Cheese,Milk|L|Creamy,Earthy|Baked
Jalapeno Mac and Cheese|Egg-free Macaroni,Vegetarian Cheese,Jalapeno|H|Spicy,Cheesy|Baked
Smoky Mac and Cheese|Egg-free Macaroni,Vegetarian Cheese,Smoked Paprika|L|Smoky,Cheesy|Baked
Butternut Mac and Cheese|Egg-free Macaroni,Squash,Vegetarian Cheese|L|Sweet,Creamy|Baked
@USA|V|Salads & Bowls
Egg-Free Garden Salad|Lettuce,Cucumber,Tomato,Lemon|L|Fresh,Tangy|Assembled
California Quinoa Bowl|Quinoa,Avocado,Carrot,Cucumber|L|Fresh,Creamy|Assembled
Vegetarian Cobb-Style Salad|Chickpeas,Avocado,Tomato,Vegetarian Cheese|L|Fresh,Creamy|Assembled
Southwestern Bean Bowl|Rice,Black Beans,Corn,Lime|M|Tangy,Spiced|Assembled
Apple Walnut Salad|Apple,Walnuts,Lettuce,Lemon|L|Sweet,Nutty|Assembled
@USA|V|Vegetarian Snacks
Buffalo Cauliflower Bites|Cauliflower,Butter,Vegetarian Hot Sauce|H|Spicy,Crispy|Roasted
Cheese Nachos|Tortilla Chips,Vegetarian Cheese,Salsa|M|Cheesy,Crispy|Baked
Soft Pretzel|Flour,Yeast,Water,Salt|L|Salty,Soft|Baked
Sweet Potato Fries|Sweet Potato,Oil,Paprika|L|Sweet,Crispy|Baked
Egg-Free Onion Rings|Onion,Flour,Water,Oil|L|Crispy,Sweet|Fried
@USA|V|Egg-Free Desserts
Egg-Free Apple Pie|Apple,Flour,Butter,Cinnamon|L|Sweet,Buttery|Baked
Egg-Free Chocolate Chip Cookies|Flour,Butter,Chocolate Chips,Sugar|L|Sweet,Rich|Baked
Egg-Free Brownies|Cocoa,Flour,Butter,Yogurt|L|Rich,Chocolatey|Baked
Vanilla Milkshake|Milk,Egg-free Ice Cream,Vanilla|L|Creamy,Sweet|Blended
Berry Crumble|Berries,Oats,Butter,Sugar|L|Fruity,Crispy|Baked
@USA|N|Chicken Burgers
Classic Chicken Sandwich|Chicken,Bun,Lettuce,Tomato|L|Smoky,Savoury|Grilled
Crispy Chicken Burger|Chicken,Flour,Eggs,Bun|L|Crispy,Creamy|Fried
Buffalo Chicken Burger|Chicken,Bun,Hot Sauce,Butter|H|Spicy,Tangy|Grilled
BBQ Chicken Burger|Chicken,Bun,BBQ Sauce,Onion|M|Smoky,Sweet|Grilled
Ranch Chicken Burger|Chicken,Bun,Ranch Dressing,Lettuce|L|Creamy,Herby|Grilled
@USA|N|Beef Burgers
Classic Beef Burger|Beef,Bun,Lettuce,Tomato|L|Smoky,Rich|Grilled
Bacon Cheeseburger|Beef,Bacon,Cheddar,Bun|L|Salty,Cheesy|Grilled
Mushroom Swiss Burger|Beef,Mushrooms,Swiss Cheese,Bun|L|Earthy,Cheesy|Grilled
Jalapeno Beef Burger|Beef,Jalapeno,Cheddar,Bun|H|Spicy,Cheesy|Grilled
Smash Burger|Beef,Bun,Cheese,Onion|L|Crispy,Rich|Pan-fried
@USA|N|Fried Chicken
Southern Fried Chicken|Chicken,Buttermilk,Flour,Paprika|M|Crispy,Spiced|Fried
Nashville Hot Chicken|Chicken,Flour,Buttermilk,Cayenne|H|Spicy,Crispy|Fried
Buffalo Wings|Chicken Wings,Hot Sauce,Butter|H|Tangy,Spicy|Fried
Chicken Tenders|Chicken,Eggs,Breadcrumbs|L|Crispy,Soft|Fried
Buttermilk Chicken Nuggets|Chicken,Buttermilk,Flour|L|Crispy,Tangy|Fried
@USA|N|BBQ & Steaks
Texas-Style Beef Brisket|Beef Brisket,Salt,Black Pepper|L|Smoky,Rich|Smoked
Kansas City-Style Ribs|Pork Ribs,Tomato Sauce,Sugar,Vinegar|M|Smoky,Sweet|Smoked
Pulled Pork|Pork Shoulder,BBQ Sauce,Vinegar|M|Smoky,Tangy|Braised
Ribeye Steak|Beef Steak,Butter,Garlic|L|Buttery,Rich|Grilled
Grilled BBQ Chicken|Chicken,BBQ Sauce,Paprika|M|Smoky,Sweet|Grilled
@USA|N|Seafood
New England Lobster Roll|Lobster,Mayonnaise,Lemon,Bun|L|Creamy,Briny|Assembled
Clam Chowder|Clams,Potato,Cream,Seafood Stock|L|Creamy,Rich|Simmered
Maryland-Style Crab Cakes|Crab,Eggs,Breadcrumbs,Mustard|M|Briny,Crispy|Pan-fried
Blackened Salmon|Salmon,Paprika,Cayenne,Butter|H|Smoky,Spicy|Pan-fried
Shrimp and Grits|Shrimp,Corn Grits,Butter,Garlic|M|Creamy,Briny|Simmered
@USA|N|Egg Breakfast Dishes
Eggs Benedict|Eggs,Ham,English Muffin,Butter|L|Creamy,Buttery|Poached
Denver Omelette|Eggs,Ham,Peppers,Cheese|L|Cheesy,Soft|Pan-fried
Breakfast Burrito|Tortilla,Eggs,Potato,Bacon|L|Rich,Savoury|Assembled
French Toast|Bread,Eggs,Milk,Cinnamon,Butter|L|Sweet,Buttery|Pan-fried
Breakfast Egg Sandwich|Eggs,Bread,Cheddar,Butter|L|Cheesy,Savoury|Assembled
@Australia|V|Vegetarian Pies
Mushroom and Cheese Pie|Mushrooms,Vegetarian Cheese,Egg-free Pastry|L|Earthy,Cheesy|Baked
Vegetarian Curry Pie|Potato,Peas,Carrot,Egg-free Pastry,Curry Powder|M|Spicy,Buttery|Baked
Spinach and Feta Pie|Spinach,Vegetarian Feta,Egg-free Pastry|L|Salty,Earthy|Baked
Pumpkin and Lentil Pie|Pumpkin,Lentils,Egg-free Pastry|L|Sweet,Earthy|Baked
Vegetarian Shepherd-Style Pie|Lentils,Carrot,Potato,Vegetable Stock|L|Creamy,Earthy|Baked
@Australia|V|Vegetable Bowls
Roasted Pumpkin Grain Bowl|Pumpkin,Quinoa,Spinach,Tahini|L|Nutty,Sweet|Assembled
Beetroot Lentil Bowl|Beetroot,Lentils,Yogurt,Lemon|L|Earthy,Creamy|Assembled
Avocado Brown Rice Bowl|Brown Rice,Avocado,Cucumber,Chickpeas|L|Creamy,Fresh|Assembled
Mediterranean Halloumi Bowl|Vegetarian Halloumi,Bulgur,Tomato|L|Salty,Fresh|Assembled
Sweet Potato Hummus Bowl|Sweet Potato,Hummus,Lettuce,Lemon|L|Sweet,Creamy|Assembled
@Australia|V|Vegetarian Burgers
Aussie Beetroot Veggie Burger|Vegetarian Patty,Beetroot,Pineapple,Egg-free Bun|L|Sweet,Tangy|Grilled
Halloumi Burger|Vegetarian Halloumi,Tomato,Egg-free Bun|L|Salty,Smoky|Grilled
Lentil Beet Burger|Lentils,Beetroot,Oats,Egg-free Bun|L|Earthy,Sweet|Pan-fried
Grilled Mushroom Burger|Mushroom,Egg-free Aioli,Egg-free Bun|L|Earthy,Smoky|Grilled
Falafel Burger|Chickpeas,Parsley,Tahini,Egg-free Bun|M|Herby,Nutty|Fried
@Australia|V|Toast & Sandwiches
Avocado Toast|Egg-free Sourdough,Avocado,Lemon|L|Creamy,Fresh|Assembled
Vegemite Toast|Egg-free Bread,Butter,Vegemite|L|Salty,Buttery|Toasted
Cheese and Tomato Toastie|Egg-free Bread,Tomato,Vegetarian Cheese|L|Cheesy,Crispy|Grilled
Roasted Vegetable Sandwich|Egg-free Bread,Zucchini,Peppers,Hummus|L|Sweet,Creamy|Assembled
Ricotta Honey Toast|Egg-free Bread,Vegetarian Ricotta,Honey,Walnuts|L|Sweet,Nutty|Toasted
@Australia|V|Vegetarian BBQ
BBQ Corn on the Cob|Corn,Butter,Lime|L|Sweet,Smoky|Grilled
Grilled Halloumi Skewers|Vegetarian Halloumi,Peppers,Lemon|L|Salty,Smoky|Grilled
BBQ Vegetable Skewers|Zucchini,Peppers,Onion,Garlic|L|Smoky,Herby|Grilled
Grilled Mushroom Steaks|Mushrooms,Rosemary,Garlic|L|Earthy,Smoky|Grilled
BBQ Pineapple|Pineapple,Cinnamon,Lime|L|Sweet,Tangy|Grilled
@Australia|V|Egg-Free Desserts
Egg-Free Anzac Biscuits|Oats,Coconut,Flour,Golden Syrup,Butter|L|Sweet,Toasty|Baked
Egg-Free Lamington|Flour,Milk,Cocoa,Coconut,Sugar|L|Sweet,Chocolatey|Baked
Egg-Free Pavlova-Style Dessert|Aquafaba,Sugar,Cream,Berries|L|Sweet,Fruity|Baked
Golden Syrup Dumplings|Flour,Milk,Butter,Golden Syrup|L|Sweet,Buttery|Simmered
Egg-Free Chocolate Slice|Flour,Cocoa,Coconut,Butter|L|Chocolatey,Rich|Baked
@Australia|N|Meat Pies
Classic Australian Meat Pie|Beef,Onion,Beef Stock,Pastry|L|Rich,Buttery|Baked
Steak and Mushroom Pie|Beef,Mushrooms,Stock,Pastry|L|Earthy,Rich|Baked
Chicken and Leek Pie|Chicken,Leek,Cream,Pastry|L|Creamy,Buttery|Baked
Steak and Cheese Pie|Beef,Cheese,Stock,Pastry|L|Cheesy,Rich|Baked
Curried Mince Pie|Minced Beef,Curry Powder,Pastry|M|Spicy,Buttery|Baked
@Australia|N|Grilled Chicken
Lemon Herb Chicken|Chicken,Lemon,Rosemary,Garlic|L|Tangy,Herby|Grilled
Peri Peri Chicken|Chicken,Chilli,Lemon,Garlic|H|Spicy,Tangy|Grilled
Honey Soy Chicken|Chicken,Honey,Soy Sauce,Ginger|L|Sweet,Smoky|Grilled
BBQ Chicken Skewers|Chicken,Peppers,Onion,BBQ Sauce|M|Smoky,Sweet|Grilled
Garlic Butter Chicken|Chicken,Butter,Garlic,Parsley|L|Garlicky,Buttery|Grilled
@Australia|N|Lamb Dishes
Rosemary Roast Lamb|Lamb,Rosemary,Garlic|L|Herby,Rich|Roasted
Grilled Lamb Chops|Lamb Chops,Lemon,Garlic|L|Smoky,Rich|Grilled
Lamb Souvlaki|Lamb,Lemon,Oregano,Garlic|L|Herby,Smoky|Grilled
Lamb Shank Stew|Lamb Shank,Carrot,Stock|L|Rich,Earthy|Braised
Spiced Lamb Kofta|Minced Lamb,Cumin,Coriander|M|Spiced,Smoky|Grilled
@Australia|N|Australian Seafood
Grilled Barramundi|Barramundi,Lemon,Parsley|L|Fresh,Briny|Grilled
Garlic BBQ Prawns|Prawns,Garlic,Butter,Lemon|L|Garlicky,Buttery|Grilled
Salt and Pepper Calamari|Squid,Flour,Salt,Pepper|M|Crispy,Briny|Fried
Fish and Chips|Fish,Flour,Potato,Oil|L|Crispy,Savoury|Fried
Tasmanian Salmon Fillet|Salmon,Lemon,Dill|L|Rich,Herby|Pan-fried
@Australia|N|BBQ & Steaks
Australian Beef Sirloin|Beef Sirloin,Salt,Black Pepper|L|Smoky,Rich|Grilled
BBQ Beef Sausages|Beef Sausage,Onion,Oil|L|Smoky,Sweet|Grilled
Kangaroo Steak|Kangaroo Steak,Rosemary,Garlic|L|Earthy,Smoky|Grilled
BBQ Pork Chops|Pork Chops,BBQ Sauce,Oil|M|Sweet,Smoky|Grilled
Pepper Steak|Beef Steak,Black Pepper,Cream|M|Creamy,Spiced|Grilled
@Australia|N|Egg Breakfast Dishes
Aussie Big Breakfast|Eggs,Bacon,Mushrooms,Tomato,Bread|L|Rich,Smoky|Pan-fried
Ricotta Hotcakes|Eggs,Ricotta,Flour,Milk|L|Sweet,Creamy|Pan-fried
Poached Eggs on Avocado Toast|Eggs,Avocado,Bread,Lemon|L|Creamy,Fresh|Poached
Bacon and Egg Roll|Bacon,Eggs,Bun,Tomato Sauce|L|Smoky,Rich|Assembled
Scrambled Eggs on Sourdough|Eggs,Butter,Sourdough,Chives|L|Buttery,Soft|Scrambled
@Mexico|V|Vegetarian Tacos
Mushroom Tacos|Mushrooms,Corn Tortillas,Onion,Lime|L|Earthy,Tangy|Assembled
Nopales Tacos|Nopales,Corn Tortillas,Lime,Tomato|M|Tangy,Fresh|Grilled
Roasted Cauliflower Tacos|Cauliflower,Corn Tortillas,Avocado,Yogurt|M|Creamy,Spicy|Roasted
Black Bean Tacos|Black Beans,Corn Tortillas,Tomato,Onion|L|Earthy,Fresh|Assembled
Poblano Rajas Tacos|Poblano Peppers,Corn,Cream,Corn Tortillas|M|Creamy,Smoky|Sauteed
@Mexico|V|Bean Burritos
Black Bean Rice Burrito|Egg-free Tortilla,Black Beans,Rice,Vegetable Stock|L|Earthy,Tangy|Rolled
Pinto Bean Cheese Burrito|Egg-free Tortilla,Pinto Beans,Vegetarian Cheese|L|Cheesy,Creamy|Rolled
Spicy Bean Burrito|Egg-free Tortilla,Beans,Rice,Jalapeno|H|Spicy,Tangy|Rolled
Sweet Potato Bean Burrito|Egg-free Tortilla,Sweet Potato,Black Beans|L|Sweet,Earthy|Rolled
Grilled Veggie Bean Burrito|Egg-free Tortilla,Peppers,Onion,Beans|M|Smoky,Tangy|Rolled
@Mexico|V|Vegetarian Quesadillas
Cheese Quesadilla|Corn Tortilla,Vegetarian Cheese,Oil|L|Cheesy,Crispy|Pan-fried
Mushroom Quesadilla|Corn Tortilla,Mushrooms,Vegetarian Cheese|L|Earthy,Cheesy|Pan-fried
Flor de Calabaza Quesadilla|Corn Tortilla,Squash Blossoms,Vegetarian Cheese|L|Fresh,Cheesy|Pan-fried
Poblano Corn Quesadilla|Corn Tortilla,Poblano Peppers,Corn,Vegetarian Cheese|M|Sweet,Smoky|Pan-fried
Spinach Bean Quesadilla|Corn Tortilla,Spinach,Beans,Vegetarian Cheese|L|Earthy,Cheesy|Pan-fried
@Mexico|V|Vegetarian Enchiladas
Cheese Enchiladas Rojas|Corn Tortillas,Vegetarian Cheese,Tomato,Chilli|M|Cheesy,Spicy|Baked
Black Bean Enchiladas|Corn Tortillas,Black Beans,Tomato,Vegetarian Cheese|M|Earthy,Tangy|Baked
Vegetable Enchiladas Verdes|Corn Tortillas,Zucchini,Tomatillo,Vegetarian Cheese|M|Tangy,Fresh|Baked
Sweet Potato Enchiladas|Corn Tortillas,Sweet Potato,Black Beans,Chilli|M|Sweet,Spicy|Baked
Vegetarian Mole Enchiladas|Corn Tortillas,Vegetables,Vegetarian Mole|M|Nutty,Rich|Baked
@Mexico|V|Rice & Beans
Vegetarian Arroz Rojo|Rice,Tomato,Vegetable Stock,Onion|L|Tangy,Aromatic|Simmered
Vegetarian Frijoles de la Olla|Pinto Beans,Onion,Garlic,Water|L|Earthy,Herby|Simmered
Vegetarian Refried Beans|Pinto Beans,Onion,Garlic,Vegetable Oil|L|Creamy,Earthy|Pan-fried
Cilantro Lime Rice|Rice,Cilantro,Lime,Vegetable Stock|L|Fresh,Tangy|Simmered
Mexican Black Bean Rice Bowl|Rice,Black Beans,Corn,Tomato|M|Earthy,Fresh|Assembled
@Mexico|V|Mexican Snacks
Guacamole and Tortilla Chips|Avocado,Lime,Onion,Tortilla Chips|L|Creamy,Crispy|Assembled
Vegetarian Elote|Corn,Egg-free Crema,Vegetarian Cheese,Chilli|M|Sweet,Spicy|Grilled
Vegetarian Sopes|Corn Masa,Beans,Lettuce,Vegetarian Cheese|M|Earthy,Creamy|Assembled
Vegetarian Tostadas|Corn Tortillas,Beans,Avocado,Salsa|M|Crispy,Tangy|Assembled
Vegetarian Cheese Tamales|Corn Masa,Vegetable Oil,Vegetarian Cheese,Vegetable Stock|L|Cheesy,Soft|Steamed
@Mexico|N|Meat Tacos
Tacos al Pastor|Pork,Pineapple,Corn Tortillas,Onion|M|Sweet,Tangy|Grilled
Carne Asada Tacos|Beef,Corn Tortillas,Cilantro,Lime|M|Smoky,Tangy|Grilled
Carnitas Tacos|Pork,Corn Tortillas,Onion,Salsa|L|Rich,Crispy|Braised
Chicken Tinga Tacos|Chicken,Corn Tortillas,Tomato,Chipotle|H|Smoky,Spicy|Simmered
Birria Tacos|Beef,Corn Tortillas,Dried Chilli,Stock|M|Rich,Spiced|Braised
@Mexico|N|Chicken Burritos
Grilled Chicken Burrito|Chicken,Tortilla,Rice,Beans|M|Smoky,Tangy|Rolled
Chipotle Chicken Burrito|Chicken,Tortilla,Chipotle,Rice|H|Smoky,Spicy|Rolled
Chicken Avocado Burrito|Chicken,Tortilla,Avocado,Lime|L|Creamy,Fresh|Rolled
Chicken Fajita Burrito|Chicken,Tortilla,Peppers,Onion|M|Smoky,Spiced|Rolled
Chicken Salsa Verde Burrito|Chicken,Tortilla,Tomatillo,Rice|M|Tangy,Fresh|Rolled
@Mexico|N|Meat Quesadillas
Chicken Cheese Quesadilla|Chicken,Tortilla,Cheese|L|Cheesy,Crispy|Pan-fried
Beef Quesadilla|Beef,Tortilla,Cheese,Peppers|M|Cheesy,Rich|Pan-fried
Chorizo Quesadilla|Pork Chorizo,Tortilla,Cheese|H|Spicy,Cheesy|Pan-fried
Carnitas Quesadilla|Pork,Tortilla,Cheese,Lime|L|Rich,Cheesy|Pan-fried
Chicken Poblano Quesadilla|Chicken,Tortilla,Poblano Peppers,Cheese|M|Smoky,Cheesy|Pan-fried
@Mexico|N|Chicken Enchiladas
Chicken Enchiladas Rojas|Chicken,Corn Tortillas,Tomato,Chilli|M|Tangy,Spicy|Baked
Chicken Enchiladas Verdes|Chicken,Corn Tortillas,Tomatillo,Cheese|M|Tangy,Fresh|Baked
Chicken Enchiladas Suizas|Chicken,Corn Tortillas,Cream,Cheese|L|Creamy,Cheesy|Baked
Chicken Mole Enchiladas|Chicken,Corn Tortillas,Mole,Sesame|M|Nutty,Rich|Baked
Chipotle Chicken Enchiladas|Chicken,Corn Tortillas,Chipotle,Tomato|H|Smoky,Spicy|Baked
@Mexico|N|Seafood Dishes
Baja Fish Tacos|Fish,Flour,Eggs,Cabbage,Corn Tortillas|L|Crispy,Tangy|Fried
Camarones al Ajillo|Prawns,Garlic,Chilli,Lime|M|Garlicky,Spicy|Sauteed
Pescado a la Veracruzana|Fish,Tomato,Olives,Capers|L|Tangy,Salty|Simmered
Grilled Shrimp Tostadas|Shrimp,Corn Tortillas,Avocado,Lime|M|Smoky,Crispy|Assembled
Seafood Rice Mexicana|Rice,Prawns,Fish,Seafood Stock|M|Briny,Tangy|Simmered
@Mexico|N|Egg Dishes
Huevos Rancheros|Eggs,Corn Tortillas,Tomato,Chilli|M|Tangy,Spicy|Pan-fried
Huevos a la Mexicana|Eggs,Tomato,Onion,Green Chilli|M|Fresh,Spicy|Scrambled
Chilaquiles with Eggs|Tortilla Chips,Salsa,Eggs,Crema|M|Tangy,Creamy|Simmered
Huevos Divorciados|Eggs,Red Salsa,Green Salsa,Tortillas|M|Tangy,Spicy|Pan-fried
Egg and Chorizo Tacos|Eggs,Pork Chorizo,Onion,Tortillas|H|Spicy,Rich|Assembled
`;

const images = {
  "Paneer Butter Masala": "/images/paneer-butter-masala.jpg",
  "Palak Paneer": "/images/palak-paneer.jpg",
  "Kadai Paneer": "/images/kadai-paneer.jpg",
  "Shahi Paneer": "/images/shahi-paneer.jpg",
  "Paneer Tikka": "/images/paneer-tikka.jpg",

  "Butter Chicken": "/images/commons-butter-chicken.jpg",
  "Chicken Tikka Masala": "/images/commons-chicken-tikka-masala.jpg",
  "Chicken Chettinad": "/images/commons-chicken-chettinad.jpg",
  "Kadai Chicken": "/images/commons-kadai-chicken.jpg",
  "Chicken Korma": "/images/commons-chicken-korma.jpg",
  "Vegetable Biryani": "/images/commons-vegetable-biryani.jpg",
  "Peas Pulao": "/images/commons-peas-pulao.jpg",
  "Lemon Rice": "/images/commons-lemon-rice.jpg",
  "Curd Rice": "/images/commons-curd-rice.jpg",
  "Tamarind Rice": "/images/commons-tamarind-rice.jpg",
  "Dal Makhani": "/images/commons-dal-makhani.jpg",
  "Chana Masala": "/images/commons-chana-masala.jpg",
  "Rajma": "/images/commons-rajma.jpg",
  "Dal Tadka": "/images/commons-dal-tadka.jpg",
  "Aloo Gobi": "/images/commons-aloo-gobi.jpg",
  "Chicken and Leek Pie": "/images/commons-chicken-and-leek-pie.jpg",
  "Eggs Benedict": "/images/commons-eggs-benedict.jpg",
  "Clam Chowder": "/images/commons-clam-chowder.jpg",
  "Crispy Chicken Burger": "/images/commons-crispy-chicken-burger.jpg",
  "Chicken Piccata": "/images/commons-chicken-piccata.jpg",
  "Honey Butter Chicken": "/images/commons-honey-butter-chicken.jpg",
  "Chicken Enchiladas Suizas": "/images/commons-chicken-enchiladas-suizas.jpg",
  "Classic Australian Meat Pie": "/images/commons-classic-australian-meat-pie.jpg",
  "Tacos al Pastor": "/images/commons-tacos-al-pastor.jpg",
  "Chicken Cacciatore": "/images/commons-chicken-cacciatore.jpg",
  "Margherita Pizza": "/images/commons-margherita-pizza.jpg",
  "Penne Arrabbiata": "/images/commons-penne-arrabbiata.jpg",
  "Spaghetti Aglio e Olio": "/images/commons-spaghetti-aglio-e-olio.jpg",
  "Caprese Salad": "/images/commons-caprese-salad.jpg",
  "Yangnyeom Chicken": "/images/commons-yangnyeom-chicken.jpg",
  "Dakgangjeong": "/images/commons-dakgangjeong.jpg",
  "Beef Bulgogi": "/images/commons-beef-bulgogi.jpg",
  "Galbi": "/images/commons-galbi.jpg",
  "Avocado Toast": "/images/commons-avocado-toast.jpg",
  "Vegemite Toast": "/images/commons-vegemite-toast.jpg",
  "Fish and Chips": "/images/commons-fish-and-chips.jpg",
  "Halloumi Burger": "/images/commons-halloumi-burger.jpg",
  "Grilled Cheese Sandwich": "/images/commons-grilled-cheese-sandwich.jpg",
  "Peanut Butter and Jelly": "/images/commons-peanut-butter-and-jelly.jpg",
  "Classic Beef Burger": "/images/commons-classic-beef-burger.jpg",
  "Southern Fried Chicken": "/images/commons-southern-fried-chicken.jpg",
  "Carne Asada Tacos": "/images/commons-carne-asada-tacos.jpg",
  "Carnitas Tacos": "/images/commons-carnitas-tacos.jpg",
  "Birria Tacos": "/images/commons-birria-tacos.jpg",
  "Guacamole and Tortilla Chips": "/images/commons-guacamole-and-tortilla-chips.jpg",
  "Hyderabadi Chicken Biryani": "/images/commons-hyderabadi-chicken-biryani.jpg",
  "Pani Puri": "/images/commons-pani-puri.jpg",
  "Pav Bhaji": "/images/commons-pav-bhaji.jpg",
  "Masala Dosa": "/images/commons-masala-dosa.jpg",
  "Tandoori Chicken": "/images/commons-tandoori-chicken.jpg",
  "Pasta alla Norma": "/images/commons-pasta-alla-norma.jpg",
  "Mushroom Risotto": "/images/commons-mushroom-risotto.jpg",
  "Rosemary Focaccia": "/images/commons-rosemary-focaccia.jpg",
  "Spaghetti Carbonara": "/images/commons-spaghetti-carbonara.jpg",
  "Traditional Tiramisu": "/images/commons-traditional-tiramisu.jpg",
  "Samgyeopsal": "/images/commons-samgyeopsal.jpg",
  "Dak Galbi": "/images/commons-dak-galbi.jpg",
  "Haemul Pajeon": "/images/commons-haemul-pajeon.jpg",
  "Gyeran Jjim": "/images/commons-gyeran-jjim.jpg",
  "Gyeran Mari": "/images/commons-gyeran-mari.jpg",
  "Nashville Hot Chicken": "/images/commons-nashville-hot-chicken.jpg",
  "Buffalo Wings": "/images/commons-buffalo-wings.jpg",
  "New England Lobster Roll": "/images/commons-new-england-lobster-roll.jpg",
  "Shrimp and Grits": "/images/commons-shrimp-and-grits.jpg",
  "French Toast": "/images/commons-french-toast.jpg",
  "BBQ Corn on the Cob": "/images/commons-bbq-corn-on-the-cob.jpg",
  "Golden Syrup Dumplings": "/images/commons-golden-syrup-dumplings.jpg",
  "Grilled Lamb Chops": "/images/commons-grilled-lamb-chops.jpg",
  "Kangaroo Steak": "/images/commons-kangaroo-steak.jpg",
  "Bacon and Egg Roll": "/images/commons-bacon-and-egg-roll.jpg",
  "Cheese Quesadilla": "/images/commons-cheese-quesadilla.jpg",
  "Cilantro Lime Rice": "/images/commons-cilantro-lime-rice.jpg",
  "Baja Fish Tacos": "/images/commons-baja-fish-tacos.jpg",
  "Huevos Rancheros": "/images/commons-huevos-rancheros.jpg",
  "Huevos a la Mexicana": "/images/commons-huevos-a-la-mexicana.jpg",
  "Garlic Naan": "/images/commons-garlic-naan.jpg",
  "Aloo Paratha": "/images/commons-aloo-paratha.jpg",
  "Aloo Samosa": "/images/commons-aloo-samosa.jpg",
  "Dhokla": "/images/commons-dhokla.jpg",
  "Gulab Jamun": "/images/commons-gulab-jamun.jpg",
  "Rasgulla": "/images/commons-rasgulla.jpg",
  "Rice Kheer": "/images/commons-rice-kheer.jpg",
  "Gajar Halwa": "/images/commons-gajar-halwa.jpg",
  "Jalebi": "/images/commons-jalebi.jpg",
  "Egg Bhurji": "/images/commons-egg-bhurji.jpg",
  "Pasta al Pomodoro": "/images/commons-pasta-al-pomodoro.jpg",
  "Saffron Risotto": "/images/commons-saffron-risotto.jpg",
  "Panzanella": "/images/commons-panzanella.jpg",
  "Tomato Bruschetta": "/images/commons-tomato-bruschetta.jpg",
  "Olive Focaccia": "/images/commons-olive-focaccia.jpg",
  "Fritto Misto di Mare": "/images/commons-fritto-misto-di-mare.jpg",
  "Ossobuco": "/images/commons-ossobuco.jpg",
  "Porchetta": "/images/commons-porchetta.jpg",
  "Gamjajeon": "/images/commons-gamjajeon.jpg",
  "Injeolmi": "/images/commons-injeolmi.jpg",
  "Songpyeon": "/images/commons-songpyeon.jpg",
  "Ojingeo Bokkeum": "/images/commons-ojingeo-bokkeum.jpg",
  "Godeungeo Gui": "/images/commons-godeungeo-gui.jpg",
  "Beef Japchae": "/images/commons-beef-japchae.jpg",
  "Jjamppong": "/images/commons-jjamppong.jpg",
  "Gyeran Bbang": "/images/commons-gyeran-bbang.jpg",
  "Soft Pretzel": "/images/commons-soft-pretzel.jpg",
  "Sweet Potato Fries": "/images/commons-sweet-potato-fries.jpg",
  "Vanilla Milkshake": "/images/commons-vanilla-milkshake.jpg",
  "Bacon Cheeseburger": "/images/commons-bacon-cheeseburger.jpg",
  "Texas-Style Beef Brisket": "/images/commons-texas-style-beef-brisket.jpg",
  "Pulled Pork": "/images/commons-pulled-pork.jpg",
  "Ribeye Steak": "/images/commons-ribeye-steak.jpg",
  "Maryland-Style Crab Cakes": "/images/commons-maryland-style-crab-cakes.jpg",
  "BBQ Pineapple": "/images/commons-bbq-pineapple.jpg",
  "Egg-Free Anzac Biscuits": "/images/commons-egg-free-anzac-biscuits.jpg",
  "Peri Peri Chicken": "/images/commons-peri-peri-chicken.jpg",
  "Lamb Souvlaki": "/images/commons-lamb-souvlaki.jpg",
  "Grilled Barramundi": "/images/commons-grilled-barramundi.jpg",
  "Salt and Pepper Calamari": "/images/commons-salt-and-pepper-calamari.jpg",
  "BBQ Pork Chops": "/images/commons-bbq-pork-chops.jpg",
  "Aussie Big Breakfast": "/images/commons-aussie-big-breakfast.jpg",
  "Nopales Tacos": "/images/commons-nopales-tacos.jpg",
  "Flor de Calabaza Quesadilla": "/images/commons-flor-de-calabaza-quesadilla.jpg",
  "Chicken Enchiladas Verdes": "/images/commons-chicken-enchiladas-verdes.jpg",
  "Chicken Mole Enchiladas": "/images/commons-chicken-mole-enchiladas.jpg",
  "Camarones al Ajillo": "/images/commons-camarones-al-ajillo.jpg",
  "Pescado a la Veracruzana": "/images/commons-pescado-a-la-veracruzana.jpg",
  "Chilaquiles with Eggs": "/images/commons-chilaquiles-with-eggs.jpg",
  "Huevos Divorciados": "/images/commons-huevos-divorciados.jpg",
  "Butter Naan": "/images/commons-butter-naan.jpg",
  "Tandoori Roti": "/images/commons-tandoori-roti.jpg",
  "Mutton Rogan Josh": "/images/commons-mutton-rogan-josh.jpg",
  "Mutton Keema": "/images/commons-mutton-keema.jpg",
  "Laal Maas": "/images/commons-laal-maas.jpg",
  "Bengali Mustard Fish": "/images/commons-bengali-mustard-fish.jpg",
  "Egg Curry": "/images/commons-egg-curry.jpg",
  "Kerala Egg Roast": "/images/commons-kerala-egg-roast.jpg",
  "Masala Omelette": "/images/commons-masala-omelette.jpg",
  "Egg Biryani": "/images/commons-egg-biryani.jpg",
  "Marinara Pizza": "/images/commons-marinara-pizza.jpg",
  "Pumpkin Risotto": "/images/commons-pumpkin-risotto.jpg",
  "Ribollita": "/images/commons-ribollita.jpg",
  "Ciabatta": "/images/commons-ciabatta.jpg",
  "Lemon Granita": "/images/commons-lemon-granita.jpg",
  "Spaghetti alle Vongole": "/images/commons-spaghetti-alle-vongole.jpg",
  "Beef Lasagna": "/images/commons-beef-lasagna.jpg",
  "Polpette al Sugo": "/images/commons-polpette-al-sugo.jpg",
  "Bistecca alla Fiorentina": "/images/commons-bistecca-alla-fiorentina.jpg",
  "Zabaglione": "/images/commons-zabaglione.jpg",
  "Vegetable Japchae": "/images/commons-vegetable-japchae.jpg",
  "Vegetarian Dubu Jorim": "/images/commons-vegetarian-dubu-jorim.jpg",
  "Dubu Buchim": "/images/commons-dubu-buchim.jpg",
  "Kongnamul Guk Vegetarian": "/images/commons-kongnamul-guk-vegetarian.jpg",
  "Spicy Pork Bulgogi": "/images/commons-spicy-pork-bulgogi.jpg",
  "Seafood Sundubu Jjigae": "/images/commons-seafood-sundubu-jjigae.jpg",
  "Beef Bibimbap": "/images/commons-beef-bibimbap.jpg",
  "Tuna Gimbap": "/images/commons-tuna-gimbap.jpg",
  "Pork Jajangmyeon": "/images/commons-pork-jajangmyeon.jpg",
  "Chicken Kalguksu": "/images/commons-chicken-kalguksu.jpg",
  "Black Bean Burger": "/images/commons-black-bean-burger.jpg",
  "Portobello Burger": "/images/commons-portobello-burger.jpg",
  "Classic Vegetarian Mac and Cheese": "/images/commons-classic-vegetarian-mac-and-cheese.jpg",
  "Buffalo Cauliflower Bites": "/images/commons-buffalo-cauliflower-bites.jpg",
  "Cheese Nachos": "/images/commons-cheese-nachos.jpg",
  "Mushroom Swiss Burger": "/images/commons-mushroom-swiss-burger.jpg",
  "Smash Burger": "/images/commons-smash-burger.jpg",
  "Chicken Tenders": "/images/commons-chicken-tenders.jpg",
  "Denver Omelette": "/images/commons-denver-omelette.jpg",
  "Breakfast Burrito": "/images/commons-breakfast-burrito.jpg",
  "Spinach and Feta Pie": "/images/commons-spinach-and-feta-pie.jpg",
  "Roasted Vegetable Sandwich": "/images/commons-roasted-vegetable-sandwich.jpg",
  "Ricotta Honey Toast": "/images/commons-ricotta-honey-toast.jpg",
  "Steak and Cheese Pie": "/images/commons-steak-and-cheese-pie.jpg",
  "BBQ Chicken Skewers": "/images/commons-bbq-chicken-skewers.jpg",
  "Rosemary Roast Lamb": "/images/commons-rosemary-roast-lamb.jpg",
  "Spiced Lamb Kofta": "/images/commons-spiced-lamb-kofta.jpg",
  "Garlic BBQ Prawns": "/images/commons-garlic-bbq-prawns.jpg",
  "Pepper Steak": "/images/commons-pepper-steak.jpg",
  "Poached Eggs on Avocado Toast": "/images/commons-poached-eggs-on-avocado-toast.jpg",
  "Mushroom Quesadilla": "/images/commons-mushroom-quesadilla.jpg",
  "Cheese Enchiladas Rojas": "/images/commons-cheese-enchiladas-rojas.jpg",
  "Vegetarian Arroz Rojo": "/images/commons-vegetarian-arroz-rojo.jpg",
  "Vegetarian Frijoles de la Olla": "/images/commons-vegetarian-frijoles-de-la-olla.jpg",
  "Vegetarian Refried Beans": "/images/commons-vegetarian-refried-beans.jpg",
  "Vegetarian Elote": "/images/commons-vegetarian-elote.jpg",
  "Vegetarian Cheese Tamales": "/images/commons-vegetarian-cheese-tamales.jpg",
  "Chicken Tinga Tacos": "/images/commons-chicken-tinga-tacos.jpg",
  "Chicken Enchiladas Rojas": "/images/commons-chicken-enchiladas-rojas.jpg",
  "Chipotle Chicken Enchiladas": "/images/commons-chipotle-chicken-enchiladas.jpg",
  "Methi Thepla": "/images/commons-batch06-20-ea167f25781f.jpg",
  "Mutton Korma": "/images/commons-batch06-37-644ad891e842.jpg",
  "Goan Fish Curry": "/images/commons-batch06-41-c4d8a21ccb76.jpg",
  "Kerala Prawn Curry": "/images/commons-batch06-42-5a84ca741a7d.jpg",
  "Tawa Prawns": "/images/commons-batch06-45-3a3310641cb6.jpg",
  "Kolkata Chicken Biryani": "/images/commons-batch06-53-03d99bc7f04c.jpg",
  "Prawn Biryani": "/images/commons-batch06-55-0e0cc7fa3289.jpg",
  "Chicken Seekh Kebab": "/images/commons-batch06-57-931bd589a97c.jpg",
  "Mutton Seekh Kebab": "/images/commons-batch06-58-609694e9e841.jpg",
  "Malai Chicken Tikka": "/images/commons-batch06-59-9227ab078d1e.jpg",
  "Tandoori Fish Tikka": "/images/commons-batch06-60-29dfb5840e6f.jpg",
  "Mushroom Pizza": "/images/commons-batch06-64-06157fd92dbd.jpg",
  "Vegetarian Pesto Pasta": "/images/commons-batch06-69-56664b0463c5.jpg",
  "Asparagus Risotto": "/images/commons-batch06-74-684c4d4517f1.jpg",
  "Pea Risotto": "/images/commons-batch06-75-473353ce2779.jpg",
  "Vegetarian Minestrone": "/images/commons-batch06-76-9e688428afd7.jpg",
  "Fennel Orange Salad": "/images/commons-batch06-80-ae214a0d0613.jpg",
  "Strawberry Sorbetto": "/images/commons-batch06-87-204801b61a53.jpg",
  "Egg-Free Pistachio Gelato": "/images/commons-batch06-88-3b685161cf02.jpg",
  "Prosciutto Pizza": "/images/commons-batch06-92-a45bd83f0951.jpg",
  "Diavola Pizza": "/images/commons-batch06-94-f8b8216582a3.jpg",
  "Spaghetti Bolognese": "/images/commons-batch06-96-3b2cb2d0b31a.jpg",
  "Chicken Milanese": "/images/commons-batch06-103-f06283ee16a6.jpg",
  "Chicken Saltimbocca": "/images/commons-batch06-104-be8c63ac3a3b.jpg",
  "Rosemary Roast Chicken": "/images/commons-batch06-105-9d2a2b42efcf.jpg",
  "Acqua Pazza Fish": "/images/commons-batch06-107-034d23743b6f.jpg",
  "Grilled Calamari": "/images/commons-batch06-108-7c49442b83db.jpg",
  "Seafood Risotto": "/images/commons-batch06-109-84f1b36c5229.jpg",
  "Spinach Frittata": "/images/commons-batch06-116-8784f9d3658e.jpg",
  "Egg-Free Pajeon": "/images/commons-batch06-137-5eb7e60e1dcb.jpg",
  "Soy Garlic Chicken": "/images/commons-batch06-152-a1cc9c662727.jpg",
  "Korean Hot Chicken": "/images/commons-batch06-153-397f4c987ceb.jpg",
  "Spicy Braised Fish": "/images/commons-batch06-164-b9e89c4395ab.jpg",
  "Bulgogi Deopbap": "/images/commons-batch06-167-7ba13601e89b.jpg",
  "Egg Rice Bowl": "/images/commons-batch06-180-da28c5a477cb.jpg",
  "Vegetarian Cheeseburger": "/images/commons-batch06-185-9a1d03bcdfc5.jpg",
  "Avocado Veggie Sandwich": "/images/commons-batch06-188-9d39e42b0aa7.jpg",
  "Apple Walnut Salad": "/images/commons-batch06-200-ac3bd15ae48a.jpg",
  "Berry Crumble": "/images/commons-batch06-210-10a3330e9b45.jpg",
  "BBQ Chicken Burger": "/images/commons-batch06-214-d4d4832ed3b8.jpg",
  "Ranch Chicken Burger": "/images/commons-batch06-215-4128b24d272a.jpg",
  "Jalapeno Beef Burger": "/images/commons-batch06-219-fc3ca58a60c8.jpg",
  "Grilled BBQ Chicken": "/images/commons-batch06-230-ffa8333b0500.jpg",
  "Blackened Salmon": "/images/commons-batch06-234-68ee94a93fa4.jpg",
  "Breakfast Egg Sandwich": "/images/commons-batch06-240-a6976a6cd792.jpg",
  "Grilled Mushroom Burger": "/images/commons-batch06-254-2ebfc6fd2918.jpg",
  "Falafel Burger": "/images/commons-batch06-255-51b4a9344abf.jpg",
  "BBQ Vegetable Skewers": "/images/commons-batch06-263-f271d1c5ef72.jpg",
  "Egg-Free Lamington": "/images/commons-batch06-267-5f4e9f449722.jpg",
  "Curried Mince Pie": "/images/commons-batch06-275-78d4043792ea.jpg",
  "Lemon Herb Chicken": "/images/commons-batch06-276-f66201e6d601.jpg",
  "Australian Beef Sirloin": "/images/commons-batch06-291-46fcab247ae1.jpg",
  "Ricotta Hotcakes": "/images/commons-batch06-297-9d7902ee4fef.jpg",
  "Mushroom Tacos": "/images/commons-batch06-301-b437eca55af3.jpg",
  "Roasted Cauliflower Tacos": "/images/commons-batch06-303-317cba055ff1.jpg",
  "Black Bean Tacos": "/images/commons-batch06-304-e03d8580daf1.jpg",
  "Pinto Bean Cheese Burrito": "/images/commons-batch06-307-2705de74616d.jpg",
  "Sweet Potato Enchiladas": "/images/commons-batch06-319-f6a52d808e1c.jpg",
  "Vegetarian Tostadas": "/images/commons-batch06-329-b582265c5cf7.jpg",
  "Grilled Chicken Burrito": "/images/commons-batch06-336-1f6830fe6fc6.jpg",
  "Chicken Cheese Quesadilla": "/images/commons-batch06-341-13e9da5ab97f.jpg",
  "Beef Quesadilla": "/images/commons-batch06-342-6f67259543d2.jpg",
  "Grilled Shrimp Tostadas": "/images/commons-batch06-354-4df8abeaab06.jpg",
  "Prawn Linguine": "/images/commons-batch06-100-ca3078c034a6.jpg",
  "Egg-Free Apple Pie": "/images/commons-batch06-206-91d602acf22e.jpg",
  "Beef Naengmyeon": "/images/commons-batch06-175-b7809f6ce188.jpg",
  "Vegetarian Shepherd-Style Pie": "/images/commons-batch06-245-93decfbbafae.jpg",
  "Grilled Halloumi Skewers": "/images/commons-batch06-262-d0cc812a3555.jpg",
  "Grilled Mushroom Steaks": "/images/commons-batch06-264-cdfa43a1e788.jpg",
  "Lucknowi Mutton Biryani": "/images/commons-batch07-52-2e17f107a3b9.jpg",
  "Garden Vegetable Pizza": "/images/commons-batch07-63-5f1264df2cb6.jpg",
  "Four Cheese Vegetarian Pizza": "/images/commons-batch07-65-c4ba8dee0f1c.jpg",
  "Pepperoni Pizza": "/images/commons-batch07-91-fc5e188b776d.jpg",
  "Sausage Pizza": "/images/commons-batch07-93-31f43396b566.jpg",
  "Egg-Free Onion Rings": "/images/commons-batch07-205-db702a409896.jpg",
  "Egg-Free Chocolate Chip Cookies": "/images/commons-batch07-207-fca2cfd1b6bf.jpg",
  "Egg-Free Brownies": "/images/commons-batch07-208-e442e168cfd3.jpg",
  "Egg-Free Garden Salad": "/images/commons-batch07-196-5480fe94cc2c.jpg",
  "Salsiccia e Peperoni": "/images/commons-batch07-115-247a1f6aa7a5.jpg",
  "Broccoli Mac and Cheese": "/images/commons-batch07-192-55328779c354.jpg",
  "California Quinoa Bowl": "/images/commons-batch07-197-a997e654551f.jpg",
  "Southwestern Bean Bowl": "/images/commons-batch07-199-294220090977.jpg",
  "Classic Chicken Sandwich": "/images/commons-batch07-211-35462566baf9.jpg",
  "Vegetarian Sopes": "/images/commons-batch07-328-f3f21fee3b49.jpg",
  "Chorizo Quesadilla": "/images/commons-batch07-343-1fe4472074fb.jpg",
  "Seafood Rice Mexicana": "/images/commons-batch07-355-67be3b5da477.jpg",
  "Tofu Mushroom Stir-Fry": "/images/commons-batch07-133-325d0b625b14.jpg",
  "Mediterranean Halloumi Bowl": "/images/commons-batch07-249-2c2a89aaee3e.jpg",
  "Egg Masala Dosa": "/images/commons-batch07-50-fc17afaa7e5b.jpg",
  "Grilled Veggie Bean Burrito": "/images/commons-batch07-310-03d874f3c02e.jpg",
  "Tasmanian Salmon Fillet": "/images/commons-batch07-290-c628f3128881.jpg",
  "Agar Panna Cotta": "/images/commons-batch07-89-dca8ae5b650b.jpg",
  "Vegetarian Kimchijeon": "/images/commons-batch07-138-a9f3ae183854.jpg",
  "Vegetarian Bibim Guksu": "/images/commons-batch07-127-aa21f7e05147.jpg",
  "Egg-Free Chive Jeon": "/images/commons-batch07-140-dd87ac809ee1.jpg",
  "Egg-Free Yachaejeon": "/images/commons-batch07-136-aedd19ae220f.jpg",
  "Garlic Crostini": "/images/commons-batch07-84-c318cd62230c.jpg",
  "Mayak Eggs": "/images/commons-batch07-178-ccf80882c89a.jpg",
  "Lamb Shank Stew": "/images/commons-batch07-284-e03906cf9d86.jpg",
  "Chicken Kimchi Rice": "/images/photo-batch08-169-22606a93af97.jpg",
  "Cheese and Tomato Toastie": "/images/photo-batch08-258-3bf63bbd2fab.jpg",
  "Mutton Sukka": "/images/photo-batch08-38-8345f3d37433.jpg",
  "Honey Soy Chicken": "/images/photo-batch08-278-7ba937b10e43.jpg",
  "BBQ Beef Sausages": "/images/photo-batch08-292-195c2d437d7b.jpg",
  "Chipotle Chicken Burrito": "/images/photo-batch08-337-ae80f4a53f05.jpg",
  "Sesame Soba Korean-Style": "/images/photo-batch08-130-8d145cafa9d1.png",
  "Egg-Free Apple Crostata": "/images/photo-batch08-90-b220e17f1d3f.jpg",
  "Chicken Fajita Burrito": "/images/photo-batch08-339-ba3cd21c1b3c.jpg",
  "Kansas City-Style Ribs": "/images/photo-batch08-227-da597021a59a.jpg",
  "Spicy Bean Burrito": "/images/photo-batch08-308-fde9f5d74572.jpg",
  "Poblano Corn Quesadilla": "/images/photo-batch08-314-3aa5099ffd81.jpg",
  "Amritsari Fish Fry": "/images/ai-batch09-44.jpg",
  "Chicken Pesto Pizza": "/images/ai-batch09-95.jpg",
  "Sicilian Tuna Steaks": "/images/ai-batch09-110.jpg",
  "Potato Frittata": "/images/ai-batch09-117.jpg",
  "Uova in Purgatorio": "/images/ai-batch09-118.jpg",
  "Egg-Free Vegetable Bibimbap": "/images/ai-batch09-121.jpg",
  "Tofu Bibimbap": "/images/ai-batch09-122.jpg",
  "Mushroom Dolsot Rice": "/images/ai-batch09-123.jpg",
  "Vegetable Gimbap": "/images/ai-batch09-124.jpg",
  "Vegetarian Kimchi Fried Rice": "/images/ai-batch09-125.jpg",
  "Vegetarian Jajangmyeon": "/images/ai-batch09-128.jpg",
  "Vegetable Kalguksu": "/images/ai-batch09-129.jpg",
  "Spicy Gochujang Tofu": "/images/ai-batch09-134.jpg",
  "Vegetarian Dubu Kimchi": "/images/ai-batch09-135.jpg",
  "Vegetarian Doenjang Jjigae": "/images/ai-batch09-141.jpg",
  "Vegetarian Sundubu Jjigae": "/images/ai-batch09-142.jpg",
  "Vegetarian Miyeok Guk": "/images/ai-batch09-143.jpg",
  "Vegetarian Kimchi Jjigae": "/images/ai-batch09-145.jpg",
  "Vegetarian Tteokbokki": "/images/ai-batch09-146.jpg",
  "Vegetarian Gungjung Tteokbokki": "/images/ai-batch09-147.jpg",
  "Grilled Cheese Rice Cakes": "/images/ai-batch09-150.jpg",
  "Spicy Pork Rice Bowl": "/images/ai-batch09-168.jpg",
  "Chickpea Burger": "/images/ai-batch09-183.jpg",
  "Sweet Potato Burger": "/images/ai-batch09-184.jpg",
  "Vegetarian Mushroom Melt": "/images/ai-batch09-189.jpg",
  "Roasted Pepper Sandwich": "/images/ai-batch09-190.jpg",
  "Jalapeno Mac and Cheese": "/images/ai-batch09-193.jpg",
  "Smoky Mac and Cheese": "/images/ai-batch09-194.jpg",
  "Butternut Mac and Cheese": "/images/ai-batch09-195.jpg",
  "Vegetarian Cobb-Style Salad": "/images/ai-batch09-198.jpg",
  "Buffalo Chicken Burger": "/images/ai-batch09-213.jpg",
  "Buttermilk Chicken Nuggets": "/images/ai-batch09-225.jpg",
  "Mushroom and Cheese Pie": "/images/ai-batch09-241.jpg",
  "Vegetarian Curry Pie": "/images/ai-batch09-242.jpg",
  "Pumpkin and Lentil Pie": "/images/ai-batch09-244.jpg",
  "Roasted Pumpkin Grain Bowl": "/images/ai-batch09-246.jpg",
  "Beetroot Lentil Bowl": "/images/ai-batch09-247.jpg",
  "Avocado Brown Rice Bowl": "/images/ai-batch09-248.jpg",
  "Sweet Potato Hummus Bowl": "/images/ai-batch09-250.jpg",
  "Aussie Beetroot Veggie Burger": "/images/ai-batch09-251.jpg",
  "Lentil Beet Burger": "/images/ai-batch09-253.jpg",
  "Egg-Free Pavlova-Style Dessert": "/images/ai-batch09-268.jpg",
  "Egg-Free Chocolate Slice": "/images/ai-batch09-270.jpg",
  "Steak and Mushroom Pie": "/images/ai-batch09-272.jpg",
  "Garlic Butter Chicken": "/images/ai-batch09-280.jpg",
  "Scrambled Eggs on Sourdough": "/images/ai-batch09-300.jpg",
  "Poblano Rajas Tacos": "/images/ai-batch09-305.jpg",
  "Black Bean Rice Burrito": "/images/ai-batch09-306.jpg",
  "Sweet Potato Bean Burrito": "/images/ai-batch09-309.jpg",
  "Spinach Bean Quesadilla": "/images/ai-batch09-315.jpg",
  "Black Bean Enchiladas": "/images/ai-batch09-317.jpg",
  "Vegetable Enchiladas Verdes": "/images/ai-batch09-318.jpg",
  "Vegetarian Mole Enchiladas": "/images/ai-batch09-320.jpg",
  "Mexican Black Bean Rice Bowl": "/images/ai-batch09-325.jpg",
  "Chicken Avocado Burrito": "/images/ai-batch09-338.jpg",
  "Chicken Salsa Verde Burrito": "/images/ai-batch09-340.jpg",
  "Carnitas Quesadilla": "/images/ai-batch09-344.jpg",
  "Chicken Poblano Quesadilla": "/images/ai-batch09-345.jpg",
  "Egg and Chorizo Tacos": "/images/ai-batch09-360.jpg",
};
const cuisineNames = {
  India: "Indian",
  Italy: "Italian",
  "South Korea": "Korean",
  USA: "American",
  Australia: "Australian",
  Mexico: "Mexican",
};

const spiceLevels = {
  L: "Mild",
  M: "Medium",
  H: "High",
};

export const dishData = [];

let country = "";
let diet = "";
let category = "";

for (const line of catalog.trim().split("\n")) {
  if (!line.trim()) continue;

  if (line.startsWith("@")) {
    const [countryName, dietCode, categoryName] =
      line.slice(1).split("|");

    country = countryName;
    diet =
      dietCode === "V"
        ? "Vegetarian"
        : "Non-Vegetarian";

    category = categoryName;
    continue;
  }

  const [
    name,
    ingredientsText,
    spice,
    flavoursText,
    cookingStyle,
  ] = line.split("|");

  const ingredients = ingredientsText.split(",");
  const flavours = flavoursText.split(",");

  dishData.push({
    id: dishData.length + 1,
    name,
    country,
    cuisine:
      category === "Paneer Dishes"
        ? "North Indian"
        : cuisineNames[country],
    diet,
    category,
    description:
      name +
      " is a " +
      flavours.join(" and ").toLowerCase() +
      " dish made with " +
      ingredients.join(", ").toLowerCase() +
      ".",
    ingredients,
    spiceLevel: spiceLevels[spice],
    flavours,
    cookingStyle,
    image: images[name] || null,
  });
}
