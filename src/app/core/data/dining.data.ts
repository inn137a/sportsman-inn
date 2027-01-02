import { upload } from './assets';

const dn = (
  name: string,
  file: string,
  cat: string,
  food: string,
  miles: number,
  phone: string,
) => ({ name, cat, food, miles, phone, src: upload('dining', 'dining_' + file) });
export const DINING = [
  dn('Pizza Hut', 'pizza_hut_1778258055', 'Casual', 'Pizza', 0.12, '(252) 429-8661'),
  dn('Bojangles', 'bojangles_1778259876', 'Casual', 'Fast food', 0.18, '(252) 793-3618'),
  dn('Golden Skillet', 'golden_skillet_1778258174', 'Casual', 'American', 0.81, '(252) 793-9083'),
  dn(
    "Belcher's Grill",
    'belcher_s_grill_1778258130',
    'Bar & Grill',
    'American',
    0.82,
    '(252) 791-1183',
  ),
  dn(
    'Rosie\'s "Tasty" Kitchen',
    'rosie_s__tasty__kitchen_1778258090',
    'Cafe',
    'American',
    0.82,
    '(252) 741-9059',
  ),
  dn('Royal Farms', 'royal_farms_1778259855', 'Cafe', 'Coffee', 0.95, '(252) 505-8322'),
  dn(
    'Trumps Restaurant 2',
    'trumps_restaurant_2___soul_food_1778257854',
    'Casual',
    'Soul food',
    1.04,
    '(252) 791-0657',
  ),
  dn(
    'Shun Xing Chinese',
    'shun_xing_chinese_restaurant_in_plymouth_1778257778',
    'Casual',
    'Chinese',
    1.29,
    '(252) 793-2199',
  ),
  dn("Mama's Pizza", 'mama_s_pizza_1778257821', 'Casual', 'Pizza', 1.31, '(252) 793-4773'),
  dn(
    "Stella's Cafe of Plymouth",
    'stella_s_cafe_of_plymouth_1778258009',
    'Breakfast',
    'American',
    1.41,
    '(252) 741-9085',
  ),
  dn(
    "Hardison's Carolina BBQ",
    'hardison_s___carolina_bbq_1778257804',
    'Casual',
    'Barbecue',
    6.44,
    '(252) 792-2666',
  ),
  dn(
  "McDonald's",
  
  'mcd',
  'Fast Food',
  'Burgers & Fast Food',
  1.35, // Replace with verified distance
  '(252) 793-9304',
),

dn(
  'Subway',
  'subway',
  'Fast Food',
  'Sandwiches',
  1.08, // Replace with verified distance
  '(252) 793-6622',
),

dn(
  'Champs Chicken',
  'champschicken',
  'Fast Food',
  'Fried Chicken',
  0.99, // Add verified distance
  '(252) 793-5884',
),

dn(
  'Burger King',
  'burgerking',
  'Fast Food',
  'Burgers',
  1.67, // Add verified distance
  '(252) 793-1199',
),

dn(
  'Taco Bell / KFC',
  'tacobell',
  'Fast Food',
  'Mexican & Fried Chicken',
  1.76, // Replace with verified distance
  '(252) 793-4499',
),

dn(
  "Wendy's",
  'wendys',
  'Fast Food',
  'Burgers & Chicken',
  0.95, // Replace with verified distance
  '(252) 741-1231',
),
];
