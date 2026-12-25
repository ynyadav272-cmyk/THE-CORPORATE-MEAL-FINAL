-- ====================================================================
-- The Corporate Meal — Menu expansion (V2)
-- Adds a FOOD/BEVERAGE category, fills out every tier, and introduces
-- a high-protein beverages lineup.
-- ====================================================================

-- 1. Category column: FOOD (default) or BEVERAGE
ALTER TABLE meals ADD COLUMN category VARCHAR(20) NOT NULL DEFAULT 'FOOD';

CREATE INDEX idx_meals_category ON meals(category);

-- 2. More FOOD items so each tier has real variety --------------------

-- LITE tier (25–30g protein, lighter)
INSERT INTO meals (name, description, image_url, diet_type, cuisine, protein_g, carbs_g, fats_g, calories, allergens, ingredients, tier, category, is_active) VALUES
('Greek Salad Bowl',       'Chickpeas, cucumber, olives, feta, olive oil',        '/images/greek-salad.jpg',   'VEG',      'MEDITERRANEAN', 22, 38, 15, 400, 'DAIRY',   'chickpeas,cucumber,tomato,feta,olive',        'LITE',  'FOOD', TRUE),
('Rajma Brown Rice Bowl',  'Kidney beans curry over brown rice',                  '/images/rajma-bowl.jpg',    'VEG',      'INDIAN',        24, 62, 8,  460, NULL,      'kidney beans,brown rice,onion,tomato,spices', 'LITE',  'FOOD', TRUE),
('Tofu Stir-Fry Bowl',     'Wok-tossed tofu, veggies, sesame, jasmine rice',      '/images/tofu-stirfry.jpg',  'VEGAN',    'ASIAN',         26, 55, 12, 450, 'SOY',     'tofu,broccoli,carrot,sesame,jasmine rice',    'LITE',  'FOOD', TRUE);

-- PRO tier (35–45g protein, performance)
INSERT INTO meals (name, description, image_url, diet_type, cuisine, protein_g, carbs_g, fats_g, calories, allergens, ingredients, tier, category, is_active) VALUES
('Grilled Chicken Rice Bowl','Herb chicken breast, brown rice, greens',           '/images/chicken-bowl.jpg',  'NON_VEG',  'CONTINENTAL',   44, 50, 12, 520, NULL,      'chicken breast,brown rice,spinach,olive oil', 'PRO',   'FOOD', TRUE),
('Fish Curry Millet Bowl', 'South-Indian fish curry with millet rice',            '/images/fish-curry.jpg',    'NON_VEG',  'INDIAN',        40, 48, 14, 500, 'SEAFOOD', 'fish,millet,coconut,curry leaves,spices',     'PRO',   'FOOD', TRUE),
('Soya Chaap Masala Bowl', 'Protein-rich soya chaap in tomato gravy, rice',       '/images/soya-chaap.jpg',    'VEG',      'INDIAN',        38, 52, 13, 510, 'SOY',     'soya chaap,rice,tomato,onion,spices',         'PRO',   'FOOD', TRUE);

-- ELITE tier (50–60g protein, maximum)
INSERT INTO meals (name, description, image_url, diet_type, cuisine, protein_g, carbs_g, fats_g, calories, allergens, ingredients, tier, category, is_active) VALUES
('Double Chicken Power Plate','Two grilled chicken fillets, quinoa, veg',         '/images/double-chicken.jpg','NON_VEG',  'CONTINENTAL',   58, 48, 16, 620, NULL,      'chicken breast,quinoa,broccoli,olive oil',    'ELITE', 'FOOD', TRUE),
('Prawn Protein Bowl',     'Garlic prawns, brown rice, sauteed greens',           '/images/prawn-bowl.jpg',    'NON_VEG',  'CONTINENTAL',   52, 44, 15, 560, 'SEAFOOD', 'prawns,brown rice,garlic,spinach,olive oil',  'ELITE', 'FOOD', TRUE),
('Paneer & Egg Muscle Bowl','Paneer, egg whites, quinoa — veg gains',             '/images/paneer-egg.jpg',    'EGGETARIAN','INDIAN',       55, 46, 17, 590, 'DAIRY,EGG','paneer,egg whites,quinoa,bell pepper,spices', 'ELITE', 'FOOD', TRUE);

-- 3. BEVERAGES lineup -------------------------------------------------
-- Tiers still apply (LITE = light/refreshing, PRO = protein drinks,
-- ELITE = high-protein gainers) so both filters compose cleanly.

INSERT INTO meals (name, description, image_url, diet_type, cuisine, protein_g, carbs_g, fats_g, calories, allergens, ingredients, tier, category, is_active) VALUES
('Cold-Pressed Green Juice','Spinach, cucumber, green apple, ginger, lemon',      '/images/green-juice.jpg',   'VEGAN',    'JUICE',    4,  22, 1,  110, NULL,       'spinach,cucumber,green apple,ginger,lemon',   'LITE',  'BEVERAGE', TRUE),
('Masala Buttermilk (Chaas)','Spiced probiotic buttermilk, cumin & mint',         '/images/chaas.jpg',         'VEG',      'INDIAN',   6,  9,  3,  90,  'DAIRY',    'yogurt,cumin,mint,ginger,curry leaves',       'LITE',  'BEVERAGE', TRUE),
('Lemon Electrolyte Cooler','Hydrating lemon, chia, pink salt & honey',           '/images/lemon-cooler.jpg',  'VEG',      'JUICE',    1,  18, 0,  80,  NULL,       'lemon,chia seeds,pink salt,honey,water',      'LITE',  'BEVERAGE', TRUE),
('Cold Brew Protein Coffee','Cold brew blended with whey — zero sugar',           '/images/protein-coffee.jpg','VEG',      'COFFEE',   20, 8,  4,  150, 'DAIRY',    'cold brew coffee,whey protein,almond milk',   'PRO',   'BEVERAGE', TRUE),
('Mango Whey Smoothie',    'Alphonso mango, whey, greek yogurt, oats',            '/images/mango-smoothie.jpg','VEG',      'SMOOTHIE', 30, 42, 6,  340, 'DAIRY',    'mango,whey protein,greek yogurt,oats,milk',   'PRO',   'BEVERAGE', TRUE),
('Berry Blast Protein Shake','Mixed berries, whey, almond milk',                  '/images/berry-shake.jpg',   'VEG',      'SMOOTHIE', 28, 30, 5,  290, 'DAIRY,NUTS','blueberry,strawberry,whey,almond milk',      'PRO',   'BEVERAGE', TRUE),
('Vegan Pea-Protein Shake','Plant protein, banana, peanut butter, oat milk',      '/images/vegan-shake.jpg',   'VEGAN',    'SMOOTHIE', 25, 34, 9,  310, 'NUTS',     'pea protein,banana,peanut butter,oat milk',   'PRO',   'BEVERAGE', TRUE),
('Chocolate Mass Gainer',  'High-calorie chocolate gainer with oats & whey',      '/images/mass-gainer.jpg',   'VEG',      'SMOOTHIE', 45, 70, 12, 620, 'DAIRY',    'whey,oats,cocoa,banana,peanut butter,milk',   'ELITE', 'BEVERAGE', TRUE);

-- ====================================================================
-- End V2
-- ====================================================================
