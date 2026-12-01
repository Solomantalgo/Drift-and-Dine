const menuItems = [
  { category: 'featured', name: 'Beef Steak', price: 'UGX 25,000', description: 'Juicy marinated steak with your choice of chips, wedges, mash or rice.', image: 'images/NewImages/food/beef-steak-compressed.jpg' },
  { category: 'featured', name: 'Chicken Pilau', price: 'UGX 20,000', description: 'Fragrant spiced rice with tender chicken, served with kachumbari.', image: 'images/NewImages/food/chicken-pilau-compressed.jpg' },
  { category: 'featured', name: 'Chicken Wrap', price: 'UGX 25,000', description: 'Stir-fried chicken toasted in sweet chilli with tomatoes, onions and pepper, wrapped in tortilla bread.', image: 'images/NewImages/food/chicken-wrap-compressed.jpg' },
  { category: 'featured', name: 'Beef Pizza', sizes: { small: 'UGX 35,000', large: 'UGX 45,000' }, description: 'Diced beef, carrots and green pepper in tomato sauce, finished with mixed herbs and cheese.', image: 'images/NewImages/food/beef-pizza-compressed.jpg' },
  { category: 'beef', name: 'Beef Steak', price: 'UGX 25,000', description: 'Juicy marinated steak, served with chips, wedges or mash.', image: 'images/NewImages/food/beef-steak-compressed.jpg' },
  { category: 'beef', name: 'Beef Curry', price: 'UGX 25,000', description: 'Beef cubes marinated and prepared with vegetables.', image: 'images/NewImages/food/beef-corner-category-compressed.jpg' },
  { category: 'beef', name: 'Beef Stew / Steak', price: 'UGX 25,000', description: 'Wet-fry beef steak, served with your choice of accompaniment.', image: 'images/NewImages/food/beef-corner-category-compressed.jpg' },
  { category: 'beef', name: 'Beef Stroganoff', price: 'UGX 25,000', description: 'Julienne-cut beef in a rich, creamy sauce.', image: 'images/NewImages/food/beef-stroganoff-compressed.jpg' },
  { category: 'beef', name: 'Pan Fried Beef', price: 'UGX 25,000', description: 'Marinated pan-fried beef with sautéed vegetables.', image: 'images/NewImages/food/beef-corner-category-compressed.jpg' },
  { category: 'pilau', name: 'Chicken Pilau', price: 'UGX 20,000', description: 'Fragrant rice cooked with tender chicken and spices, served with kachumbari.', image: 'images/NewImages/food/chicken-pilau-compressed.jpg' },
  { category: 'pilau', name: 'Chicken Wrap', price: 'UGX 25,000', description: 'Stir-fried chicken toasted in sweet chilli with tomatoes, onions and pepper, wrapped in tortilla bread.', image: 'images/NewImages/food/chicken-wrap-compressed.jpg' },
  { category: 'pilau', name: 'Beef Pilau', price: 'UGX 20,000', description: 'Fragrant rice cooked with tender beef and spices, served with kachumbari.', image: 'images/NewImages/food/pilau-category-compressed.jpg' },
  { category: 'pilau', name: 'Goat Pilau', price: 'UGX 20,000', description: 'Fragrant rice cooked with tender goat meat and spices, served with kachumbari.', image: 'images/NewImages/food/pilau-category-compressed.jpg' },
  { category: 'pilau', name: 'Egg Wrap', price: 'UGX 15,000', description: 'Spanish omelette with Thousand Island dressing, lettuce, tomatoes and onions in tortilla bread.', image: 'images/NewImages/food/spanish-omelette-compressed.jpg' },
  { category: 'pizza', name: 'Beef Pizza', sizes: { small: 'UGX 35,000', large: 'UGX 45,000' }, description: 'Diced beef, carrots and green pepper in tomato sauce, finished with mixed herbs and cheese.', image: 'images/NewImages/food/beef-pizza-compressed.jpg' },
  { category: 'pizza', name: 'Chicken Pizza', sizes: { small: 'UGX 35,000', large: 'UGX 45,000' }, description: 'Diced chicken, carrots and green pepper in tomato sauce, finished with mixed herbs and cheese.', image: 'images/NewImages/food/chicken-pizza-compressed.jpg' },
  { category: 'pizza', name: 'Margherita Pizza', sizes: { small: 'UGX 25,000', large: 'UGX 30,000' }, description: 'Sweet pomodoro sauce, olives, oregano and cheese.', image: 'images/NewImages/food/pizza-category-compressed.jpg' },
  { category: 'pizza', name: 'Hawaiian Pizza', sizes: { small: 'UGX 35,000', large: 'UGX 45,000' }, description: 'Ham, pineapple and cheese.', image: 'images/NewImages/food/pizza-category-compressed.jpg' },
  { category: 'pizza', name: 'Tuna Pizza', sizes: { small: 'UGX 35,000', large: 'UGX 45,000' }, description: 'Tuna, onions, green pepper and cheese.', image: 'images/NewImages/food/pizza-category-compressed.jpg' },
  { category: 'platters', name: 'Platter for 4 pax', price: 'UGX 90,000', description: 'Grilled chicken, wet-fry goat, nyama choma, rice, chapati and kachumbari.', image: 'images/NewImages/food/sharing-platter-for-four-compressed.jpg' },
  { category: 'platters', name: 'Platter for 8 pax', price: 'UGX 170,000', description: 'A generous spread of grilled chicken, wet-fry goat, nyama choma, rice, chapati and kachumbari.', image: 'images/NewImages/food/platters-category-compressed.jpg' },
  { category: "breakfast", name: "Egg (Style of choice)", price: "UGX 6,000", description: "Egg prepared in your style of choice.", image: "images/NewImages/food/Breakfast/Egg-choice-of-style.jpg" }, { category: "breakfast", name: "Pair of Sausages", price: "UGX 8,000", description: "Two sausages served as a breakfast favourite.", image: "images/NewImages/food/Breakfast/Pair of Sausages.jpg" }, { category: "breakfast", name: "Spanish Omelette", price: "UGX 10,000", description: "Spanish omelette with a generous, satisfying finish.", image: "images/NewImages/food/Breakfast/Spanish Omelette.jpg" }, { category: "breakfast", name: "Chapati", price: "UGX 3,000", description: "Freshly prepared chapati.", image: "images/NewImages/food/Breakfast/Chapati.jpg" }, { category: "breakfast", name: "Pair of Samosa", price: "UGX 5,000", description: "Two crisp samosas.", image: "images/NewImages/food/Breakfast/Pair of Samosas.jpg" }, { category: "hotdrinks", name: "Hot Chocolate", price: "UGX 10,000", description: "Rich, comforting hot chocolate.", image: "images/NewImages/food/Breakfast/Hot Chocolate.jpg" }, { category: "hotdrinks", name: "African Coffee", price: "UGX 10,000", description: "A full-bodied African coffee.", image: "images/NewImages/food/Breakfast/African Coffee.jpg" }, { category: "hotdrinks", name: "Black Coffee", price: "UGX 8,000", description: "Bold black coffee.", image: "images/NewImages/food/Breakfast/Black Coffee.jpg" }, { category: "hotdrinks", name: "Cappuccino", price: "UGX 10,000", description: "Espresso with steamed milk and foam.", image: "images/NewImages/food/Breakfast/Cappuccino.jpg" }, { category: "hotdrinks", name: "Espresso (Single)", price: "UGX 5,000", description: "A single shot of espresso.", image: "images/NewImages/food/Breakfast/Espresso (Single).jpg" }, { category: "hotdrinks", name: "Espresso (Double)", price: "UGX 6,000", description: "A double shot of espresso.", image: "images/NewImages/food/Breakfast/Espresso (Double).jpg" }, { category: "hotdrinks", name: "Macchiato", price: "UGX 6,000", description: "Espresso marked with milk.", image: "images/NewImages/food/Breakfast/Macchiato.jpg" }, { category: "hotdrinks", name: "Affogato", price: "UGX 10,000", description: "Espresso poured over a sweet finish.", image: "images/NewImages/food/Breakfast/Affogato.jpg" }, { category: "hotdrinks", name: "Cafe Mocha", price: "UGX 10,000", description: "Espresso, chocolate and steamed milk.", image: "images/NewImages/food/Breakfast/Cafe Mocha.jpg" }, { category: "hotdrinks", name: "Cafe Latte (Single)", price: "UGX 8,000", description: "A single cafe latte.", image: "images/NewImages/food/Breakfast/Cafe Latte (Single).jpg" }, { category: "hotdrinks", name: "Cafe Latte (Double)", price: "UGX 10,000", description: "A double cafe latte.", image: "images/NewImages/food/Breakfast/Cafe Latte (Double).jpg" }, { category: "hotdrinks", name: "Americano", price: "UGX 6,000", description: "Espresso topped with hot water for a smooth, bold cup.", image: "images/NewImages/food/Breakfast/Black Coffee.jpg" }, { category: "goat", name: "Wetfry Goat Meat (Kilo)", price: "UGX 45,000", description: "Wet-fry goat meat.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "goat", name: "Wetfry Goat Meat (Half)", price: "UGX 25,000", description: "Wet-fry goat meat.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "goat", name: "Wetfry Goat Meat (Quarter)", price: "UGX 15,000", description: "Wet-fry goat meat.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "goat", name: "Dryfry Goat Meat (Kilo)", price: "UGX 45,000", description: "Dry-fry goat meat.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "goat", name: "Dryfry Goat Meat (Half)", price: "UGX 25,000", description: "Dry-fry goat meat.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "goat", name: "Goat Choma (Kilo)", price: "UGX 45,000", description: "Goat choma.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "goat", name: "Goat Choma (Half)", price: "UGX 25,000", description: "Goat choma.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Sukuma Wiki", price: "UGX 3,000", description: "Sukuma wiki side dish.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Posho", price: "UGX 3,000", description: "Posho side dish.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Chapati", price: "UGX 3,000", description: "Freshly prepared chapati.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Cabbage", price: "UGX 3,000", description: "Cabbage side dish.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Kachumbari", price: "UGX 4,000", description: "Fresh kachumbari.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Rice", price: "UGX 5,000", description: "Steamed rice.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Mashed Matoke", price: "UGX 5,000", description: "Mashed matoke.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Mashed Potato", price: "UGX 10,000", description: "Mashed potato.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Gravy", price: "UGX 5,000", description: "Rich gravy.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Chips", price: "UGX 10,000", description: "Crisp chips.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "sides", name: "Wedges", price: "UGX 10,000", description: "Seasoned potato wedges.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "fish", name: "Whole Fish, Deep Fried", price: "UGX 35,000", description: "Well marinated, deep fried, served with salad, wedges and chips.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "fish", name: "Whole Fish, Wetfry", price: "UGX 35,000", description: "Well marinated pan-fried fish served with chips, posho, wedges or rice.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "fish", name: "Fish Fingers", price: "UGX 25,000", description: "Served with rice, wedges or chips.", image: "images/NewImages/food/platters-category-compressed.jpg" }, { category: "fish", name: "Grilled Fish Fillet", price: "UGX 30,000", description: "Marinated and grilled fish fillet served with potato wedges, steamed vegetables or chips.", image: "images/NewImages/food/platters-category-compressed.jpg" }, 
];

const categoryImages = {
  breakfast: 'images/NewImages/food/Breakfast/Cover image.jpg',
  hotdrinks: 'images/NewImages/food/Breakfast/Cappuccino.jpg',
  goat: 'images/NewImages/food/Goat-Corner/Wet-Fry Goat Meat.png',
  fish: 'images/NewImages/food/Fish/whole-fish-wetfry.jpg',
  chicken: 'images/NewImages/food/Chicken/Chicken (Local), Wet Fry.jfif',
  beef: 'images/NewImages/food/Beef/Beef Steak.jfif',
  pizza: 'images/NewImages/food/Pizza/Margherita Pizza.jfif'
};
const breakfastImages = {
  'Egg (Style of choice)': 'images/NewImages/food/Breakfast/Egg-choice-of-style.jpg',
  'Pair of Sausages': 'images/NewImages/food/Breakfast/Pair of Sausages.jpg',
  'Spanish Omelette': 'images/NewImages/food/Breakfast/Spanish Omelette.jpg',
  'Chapati': 'images/NewImages/food/Breakfast/Chapati.jpg',
  'Pair of Samosa': 'images/NewImages/food/Breakfast/Pair of Samosas.jpg'
};
const hotDrinkImages = {
  'Hot Chocolate': 'images/NewImages/food/Breakfast/Hot Chocolate.jpg',
  'African Coffee': 'images/NewImages/food/Breakfast/African Coffee.jpg',
  'Black Coffee': 'images/NewImages/food/Breakfast/Black Coffee.jpg',
  'Cappuccino': 'images/NewImages/food/Breakfast/Cappuccino.jpg',
  'Espresso (Single)': 'images/NewImages/food/Breakfast/Espresso (Single).jpg',
  'Espresso (Double)': 'images/NewImages/food/Breakfast/Espresso (Double).jpg',
  'Cafe Latte (Single)': 'images/NewImages/food/Breakfast/Cafe Latte (Single).jpg',
  'Cafe Latte (Double)': 'images/NewImages/food/Breakfast/Cafe Latte (Double).jpg',
  'Cafe Mocha': 'images/NewImages/food/Breakfast/Cafe Mocha.jpg',
  'Macchiato': 'images/NewImages/food/Breakfast/Macchiato.jpg',
  'Affogato': 'images/NewImages/food/Breakfast/Affogato.jpg'
};
const itemImageOverrides = {
  'Wetfry Goat Meat (Kilo)': 'images/NewImages/food/Goat-Corner/Wet-Fry Goat Meat.png',
  'Wetfry Goat Meat (Half)': 'images/NewImages/food/Goat-Corner/Wet-Fry Goat Meat.png',
  'Wetfry Goat Meat (Quarter)': 'images/NewImages/food/Goat-Corner/Wet-Fry Goat Meat.png',
  'Dryfry Goat Meat (Kilo)': 'images/NewImages/food/Goat-Corner/Dry-goat-kilo.jpg',
  'Dryfry Goat Meat (Half)': 'images/NewImages/food/Goat-Corner/dry-goat-half.jpg',
  'Goat Choma': 'images/NewImages/food/Goat-Corner/Goat Choma.jfif',
  'Whole Fish, Deep Fried': 'images/NewImages/food/Fish/Whole Fish, Deep Fried.jfif',
  'Whole Fish, Wetfry': 'images/NewImages/food/Fish/whole-fish-wetfry.jpg',
  'Fish Fingers': 'images/NewImages/food/Fish/Fish Fingers.jfif',
  'Grilled Fish Fillet': 'images/NewImages/food/Fish/Grilled Fish Fillet.jfif',
  'Chicken (local) Wet Fry': 'images/NewImages/food/Chicken/Chicken (Local), Wet Fry.jfif',
  'Chicken (local) Boiled': 'images/NewImages/food/Chicken/Chicken (Local), Boiled.jfif',
  'Oven Grilled Chicken': 'images/NewImages/food/Chicken/Oven Grilled Chicken.jfif',
  'Chicken Brochette': 'images/NewImages/food/Chicken/Chicken Brochette.jfif',
  'Stir Fried Chicken': 'images/NewImages/food/Chicken/Stir Fried Chicken.jfif',
  'Beef Steak': 'images/NewImages/food/Beef/Beef Steak.jfif',
  'Beef Curry': 'images/NewImages/food/Beef/Beef Curry.jfif',
  'Beef Stew / Steak': 'images/NewImages/food/Beef/Beef Stew  Steak (Wetfry Beef Steak).jfif',
  'Beef Stroganoff': 'images/NewImages/food/Beef/Beef Stroganoff.jfif',
  'Pan Fried Beef': 'images/NewImages/food/Beef/Pan Fried Beef.jfif',
  'Chicken Pilau': 'images/NewImages/food/Pilau/Chicken Pilau.jfif',
  'Beef Pilau': 'images/NewImages/food/Pilau/Beef Pilau.jfif',
  'Goat Pilau': 'images/NewImages/food/Pilau/Goat Pilau.jpeg',
  'Chicken Wrap': 'images/NewImages/food/chicken-wrap-compressed.jpg',
  'Egg Wrap': 'images/NewImages/food/spanish-omelette-compressed.jpg',
  'Beef Pizza': 'images/NewImages/food/Pizza/Beef Pizza.jfif',
  'Chicken Pizza': 'images/NewImages/food/Pizza/Chicken Pizza.jfif',
  'Margherita Pizza': 'images/NewImages/food/Pizza/Margherita Pizza.jfif',
  'Hawaiian Pizza': 'images/NewImages/food/Pizza/Hawaiian Pizza.jfif',
  'Tuna Pizza': 'images/NewImages/food/Pizza/Tuna Pizza.jfif',
  'Platter for 4 pax': 'images/NewImages/food/sharing-platter-for-four-compressed.jpg',
  'Platter for 8 pax': 'images/NewImages/food/platters-category-compressed.jpg'
};
const sizeLabels = { small: 'Small', large: 'Large', kilo: 'Kilo', half: 'Half', quarter: 'Quarter', full: 'Full', '75cl Bottle': '75cl Bottle', '70cl Bottle': '70cl Bottle', '1L Bottle': '1L Bottle', '1.5L Bottle': '1.5L Bottle', Tot: 'Tot' };
const weightVariants = {
  goat: [
    { name: 'Wetfry Goat Meat', description: 'Wet-fry goat meat served with your favourite sides.', sizes: { kilo: 'UGX 45,000', half: 'UGX 25,000', quarter: 'UGX 15,000' }, image: 'images/NewImages/food/Goat-Corner/Wet-Fry Goat Meat.png', waterIncluded: true },
    { name: 'Dryfry Goat Meat', description: 'Dry-fry goat meat served with your favourite sides.', sizes: { kilo: 'UGX 45,000', half: 'UGX 25,000' }, image: 'images/NewImages/food/Goat-Corner/Dry-goat-kilo.jpg', waterIncluded: true },
    { name: 'Goat Choma', description: 'Tender goat choma served with your favourite sides.', sizes: { kilo: 'UGX 45,000', half: 'UGX 25,000' }, image: 'images/NewImages/food/Goat-Corner/Goat Choma.jfif', waterIncluded: true }
  ],
  fish: [
    { name: 'Whole Fish, Deep Fried', description: 'Well marinated, deep fried, served with salad, wedges and chips.', price: 'UGX 35,000', image: 'images/NewImages/food/Fish/Whole Fish, Deep Fried.jfif', waterIncluded: true },
    { name: 'Whole Fish, Wetfry', description: 'Choice of spiced curry and well marinated pan-fried fish served with chips, posho, wedges or rice.', price: 'UGX 35,000', image: 'images/NewImages/food/Fish/whole-fish-wetfry.jpg', waterIncluded: true },
    { name: 'Fish Fingers', description: 'Served with rice, wedges or chips.', price: 'UGX 25,000', image: 'images/NewImages/food/Fish/Fish Fingers.jfif', waterIncluded: true },
    { name: 'Grilled Fish Fillet', description: 'Marinated and grilled fish fillet served with potato wedges, steamed vegetables or chips.', price: 'UGX 30,000', image: 'images/NewImages/food/Fish/Grilled Fish Fillet.jfif', waterIncluded: true }
  ],
  chicken: [
    { name: 'Chicken (local) Wet Fry', description: 'Tender local chicken prepared wet-fry style and served with your choice of sides.', sizes: { full: 'UGX 70,000', half: 'UGX 40,000', quarter: 'UGX 25,000' }, image: 'images/NewImages/food/Chicken/Chicken (Local), Wet Fry.jfif', waterIncluded: true },
    { name: 'Chicken (local) Boiled', description: 'Freshly prepared local chicken boiled to order and served with your choice of sides.', sizes: { full: 'UGX 65,000', half: 'UGX 35,000', quarter: 'UGX 20,000' }, image: 'images/NewImages/food/Chicken/Chicken (Local), Boiled.jfif', waterIncluded: true },
    { name: 'Oven Grilled Chicken', description: 'Freshly prepared oven-grilled chicken served with your choice of sides.', sizes: { full: 'UGX 50,000', half: 'UGX 25,000', quarter: 'UGX 15,000' }, image: 'images/NewImages/food/Chicken/Oven Grilled Chicken.jfif', waterIncluded: true },
    { name: 'Chicken Brochette', description: 'Marinated 250g chicken cubes, skewered and served with seasonal vegetables and chips or rice.', price: 'UGX 30,000', image: 'images/NewImages/food/Chicken/Chicken Brochette.jfif', waterIncluded: false },
    { name: 'Stir Fried Chicken', description: 'Strip-cut chicken, cabbage, carrots, garlic and soy sauce served with rice or chips.', price: 'UGX 30,000', image: 'images/NewImages/food/Chicken/Stir Fried Chicken.jfif', waterIncluded: false }
  ]
};

// Build the final normalised list:
// 1. Keep everything that isn't a size-variant category (goat / fish / chicken).
// 2. For size-variant categories, use weightVariants as the sole source of truth —
//    one card per dish, all sizes shown together under one image.
const normalizedMenuItems = menuItems.filter(item => !['goat', 'fish', 'chicken'].includes(item.category));

Object.entries(weightVariants).forEach(([category, items]) => {
  normalizedMenuItems.push(...items.map(item => ({ ...item, category })));
});

menuItems.splice(0, menuItems.length, ...normalizedMenuItems);
menuItems.forEach(item => {
  if (item.category === 'hotdrinks') {
    item.category = 'drinks';
    item.drinkType = 'Hot Drinks';
  }
});
menuItems.push(...window.blackRoomDrinkMenu.map(item => ({
  ...item,
  image: null
})));
const encodeAssetUrl = (url) => encodeURI(url).replace(/\(/g, '%28').replace(/\)/g, '%29');
menuItems.forEach(item => {
  const override = itemImageOverrides[item.name];
  item.image = (override || item.image) ? encodeAssetUrl(override || item.image) : '';
  const inMealWaterGroup = ['goat', 'fish', 'beef', 'chicken', 'pilau', 'platters'].includes(item.category);
  item.waterIncluded = item.category === 'pizza' || inMealWaterGroup || item.name === 'Chicken Wrap' || item.name === 'Egg Wrap';
});
const menuGrid = document.querySelector('#menu-grid');
const menuGateway = document.querySelector('#menu-gateway');
const menuContent = document.querySelector('#menu-content');
const menuHeading = document.querySelector('#menu-path-heading');
const menuFoot = document.querySelector('.menu-foot');
const foodCategoryGrid = document.querySelector('.menu-category-grid');
const drinkTypeNav = document.querySelector('#drink-type-nav');
['all', 'breakfast', 'sides', 'goat', 'fish', 'chicken', 'beef', 'pilau', 'pizza', 'platters'].forEach(category => {
  const tab = foodCategoryGrid.querySelector('[data-category=' + category + ']');
  if (tab) foodCategoryGrid.appendChild(tab);
});
const foodTabs = [...foodCategoryGrid.querySelectorAll('button')];
const drinkOrder = ['Juices', 'Soft Drinks', 'Health Corner', 'Mocktails', 'Milk Shakes', 'Ice Cream', 'Smoothies', 'Hot Drinks', 'Cocktails', 'Gin', 'Tequila', 'Aperitifs', 'Single Malt', 'Liqueurs', 'Irish Whiskey', 'Blended Whisky', 'Bourbon', 'Johnnie Walker', 'Vodka', 'Rum', 'Sparkling Wine', 'Cognac', 'Nederburg', 'KWV', 'Fragolino', 'Four Cousins', 'Robertson', 'Other Beverages'];
// Explicit zero-based tile positions in the 4-column × 7-row sprite. Tiles are chosen by visible subject, not menu order.
const drinkSpriteTileByType = {
  'Juices': 0, 'Soft Drinks': 4, 'Health Corner': 6, 'Mocktails': 8,
  'Milk Shakes': 9, 'Ice Cream': 10, 'Smoothies': 11, 'Hot Drinks': 12,
  'Cocktails': 13, 'Gin': 14, 'Aperitifs': 16,
  'Single Malt': 17, 'Liqueurs': 18, 'Irish Whiskey': 19, 'Blended Whisky': 20,
  'Bourbon': 21, 'Johnnie Walker': 22, 'Vodka': 23, 'Rum': 24,
  'Sparkling Wine': 25, 'Cognac': 15, 'Nederburg': 26, 'Other Beverages': 27,
};
// Unique generic illustrations fill sprite gaps for categories without a relevant tile; these are not product photos.
const drinkCategoryIllustrations = {
  'Tequila': 'images/NewImages/drink-categories/tequila-generic-category-ai.jpg',
  'KWV': 'images/NewImages/drink-categories/wine-pour-red-generic-category-ai.jpg',
  'Fragolino': 'images/NewImages/drink-categories/wine-rose-generic-category-ai.jpg',
  'Four Cousins': 'images/NewImages/drink-categories/wine-pair-generic-category-ai.jpg',
  'Robertson': 'images/NewImages/drink-categories/wine-still-life-generic-category-ai.jpg',
};
const drinkCategoryImages = {
  'All drinks': 'images/NewImages/black-room-drinks-category-ai.png',
};
const drinkCategorySprite = 'images/NewImages/black-room-drink-category-sprite-ai.png';
const drinkItems = menuItems.filter(item => item.category === 'drinks');
const drinkTypes = [...new Set(drinkItems.map(item => item.drinkType))].sort((a, b) => drinkOrder.indexOf(a) - drinkOrder.indexOf(b));
const drinkTypeNavButtons = new Map();
const foodGroups = ['breakfast', 'sides', 'goat', 'fish', 'chicken', 'beef', 'pilau', 'pizza', 'platters'];
const categoryLabels = { breakfast: 'Breakfast', sides: 'Side dishes', goat: 'Goat corner &amp; sides', fish: 'Fish corner', chicken: 'Chicken corner &amp; sides', beef: 'Beef corner', pilau: 'Pilau &amp; wraps', pizza: 'Pizza', platters: 'Platters' };
function waterBadgeMarkup(item) {
  if (!item.waterIncluded) return '';
  const label = item.category === 'pizza' ? 'Free two bottles of water for every pizza.' : 'Free bottle of water for every plate of meal.';
  return '<span class=\'water-badge' + (item.category === 'pizza' ? ' water-badge--pizza' : '') + '\'><svg class=\'water-bottle\' viewBox=\'0 0 16 20\' aria-hidden=\'true\'><path d=\'M6 1h4v3l2 2v11.5c0 .8-.7 1.5-1.5 1.5h-5C4.7 19 4 18.3 4 17.5V6l2-2V1Zm0 3h4M4.5 8h7\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'1.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg>' + label + '</span>';
}
const escapeMenuText = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
function priceMarkup(item, index) {
  const isSideOptional = ['goat', 'chicken'].includes(item.category);
  const sizeButtons = item.sizes ? Object.entries(item.sizes).map(([size, value]) => '<button type=\'button\' class=\'menu-add\' data-add-item data-item-index=\'' + index + '\' data-size=\'' + size + '\'><span>' + (sizeLabels[size] || size[0].toUpperCase() + size.slice(1)) + '</span><strong>' + value + '</strong></button>').join('') : '<button type=\'button\' class=\'menu-add menu-add-single\' data-add-item data-item-index=\'' + index + '\'><span>Add to order</span><strong>+ </strong></button>';
  const sidesButton = isSideOptional ? '<button type=\'button\' class=\'menu-add menu-add-sides\' data-add-sides data-item-index=\'' + index + '\'><span>Pick sides</span><strong>+</strong></button>' : '';
  return '<div class=\'menu-order-options\'>' + sizeButtons + sidesButton + '</div>';
}
function cardMarkup(item) {
  const index = menuItems.indexOf(item);
  const safeName = escapeMenuText(item.name);
  const orderName = item.category === 'drinks' ? escapeMenuText(item.drinkType + ' — ' + item.name) : safeName;
  const drinkTypeAttribute = item.category === 'drinks' ? ' data-order-name="' + orderName + '"' : '';
  const priceHtml = item.sizes ? '<span class=\'menu-card-price menu-card-sizes\'>' + Object.entries(item.sizes).map(([size, value]) => '<span><small>' + (sizeLabels[size] || size) + '</small><strong>' + value + '</strong></span>').join('') + '</span>' : '<span class=\'menu-card-price\'>' + item.price + '</span>';
  const descriptionHtml = item.description ? '<p>' + item.description + '</p>' : '';
  const imageHtml = item.image ? '<div class=\'menu-card-image\'><img src=\'' + item.image + '\' alt="' + safeName + '" loading=\'lazy\'></div>' : '';
  return '<article class=\'menu-card\'' + drinkTypeAttribute + '>' + imageHtml + '<div class=\'menu-card-body\'><div class=\'menu-card-top\'><h3>' + safeName + '</h3>' + priceHtml + '</div>' + descriptionHtml + waterBadgeMarkup(item) + priceMarkup(item, index) + '</div></article>';
}
function foodGroupContent(group) {
  return menuItems.filter(item => item.category === group).map(cardMarkup).join('');
}
function renderFoodMenu() {
  menuGrid.innerHTML = foodGroups.map(group => '<section class="menu-category-section" data-menu-section="' + group + '"><div class="menu-section-heading"><span>' + categoryLabels[group] + '</span></div><div class="menu-section-grid">' + foodGroupContent(group) + '</div></section>').join('');
  observeMenuSections();
}
function renderDrinksMenu() {
  menuGrid.innerHTML = drinkTypes.map(type => '<section class="menu-category-section drink-type-group" data-drink-type="' + escapeMenuText(type) + '"><div class="menu-section-heading drink-type-heading"><span>' + escapeMenuText(type) + '</span></div><div class="menu-section-grid">' + drinkItems.filter(item => item.drinkType === type).map(cardMarkup).join('') + '</div></section>').join('');
  observeMenuSections();
}
function centerNavButton(button, nav) {
  if (!button || !nav) return;
  if (getComputedStyle(nav).flexDirection === 'column' && nav.scrollHeight > nav.clientHeight) {
    const navRect = nav.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const target = nav.scrollTop + buttonRect.top - navRect.top - (nav.clientHeight - buttonRect.height) / 2;
    nav.scrollTo({ top: Math.max(0, Math.min(target, nav.scrollHeight - nav.clientHeight)), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    return;
  }
  if (nav.scrollWidth <= nav.clientWidth) return;
  const target = button.offsetLeft - (nav.clientWidth - button.offsetWidth) / 2;
  nav.scrollTo({ left: Math.max(0, Math.min(target, nav.scrollWidth - nav.clientWidth)), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function setFoodActive(category, centerTab = true) {
  foodTabs.forEach(button => {
    const active = button.dataset.category === category;
    const wasActive = button.classList.contains('active');
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
    if (active && centerTab && !wasActive) centerNavButton(button, foodCategoryGrid);
  });
}
function setDrinkActive(type, centerTab = true) {
  drinkTypeNavButtons.forEach((button, key) => {
    const active = key === type;
    const wasActive = button.classList.contains('active');
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
    if (active && centerTab && !wasActive) centerNavButton(button, drinkTypeNav);
  });
}
function observeMenuSections() {
  if (window.menuScrollHandler) {
    window.removeEventListener('scroll', window.menuScrollHandler);
    window.removeEventListener('resize', window.menuScrollHandler);
  }
  window.menuScrollHandler = () => {
    const isFood = window.activeMenuPath === 'food';
    const isDrinks = window.activeMenuPath === 'drinks';
    if (!isFood && !isDrinks) return;
    const sections = [...menuGrid.querySelectorAll(isFood ? '[data-menu-section]' : '[data-drink-type]')];
    if (!sections.length) return;
    const menuRect = menuGrid.getBoundingClientRect();
    if (menuRect.top > window.innerHeight * 0.75 || menuRect.bottom < 150) {
      if (isFood) setFoodActive('all', false);
      else setDrinkActive('all', false);
      return;
    }
    const marker = Math.max(155, Math.min(245, window.innerHeight * 0.28));
    const current = sections.filter(section => section.getBoundingClientRect().top <= marker).pop();
    if (isFood) setFoodActive(current ? current.dataset.menuSection : 'all');
    else setDrinkActive(current ? current.dataset.drinkType : 'all');
  };
  window.addEventListener('scroll', window.menuScrollHandler, { passive: true });
  window.addEventListener('resize', window.menuScrollHandler, { passive: true });
  requestAnimationFrame(window.menuScrollHandler);
}
function selectMenuPath(path) {
  window.activeMenuPath = path;
  menuGateway.hidden = true;
  menuContent.hidden = false;
  menuHeading.textContent = path === 'food' ? 'Food menu' : 'Drinks menu';
  foodCategoryGrid.hidden = path !== 'food';
  drinkTypeNav.hidden = path !== 'drinks';
  menuFoot.hidden = path !== 'food';
  if (path === 'food') {
    setFoodActive('all', false);
    renderFoodMenu();
  } else {
    setDrinkActive('all');
    renderDrinksMenu();
  }
}

const allDrinksButton = document.createElement('button');
allDrinksButton.type = 'button';
allDrinksButton.className = 'active';
allDrinksButton.dataset.drinkType = 'all';
allDrinksButton.setAttribute('role', 'tab');
allDrinksButton.setAttribute('aria-selected', 'true');
allDrinksButton.innerHTML = '<img src="' + drinkCategoryImages['All drinks'] + '" alt="" /><span><strong>All drinks</strong><small>Browse all</small></span>';
drinkTypeNavButtons.set('all', allDrinksButton);
drinkTypeNav.appendChild(allDrinksButton);
drinkTypes.forEach(type => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = '';
  button.dataset.drinkType = type;
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-selected', 'false');
  const illustration = drinkCategoryIllustrations[type];
  const imageIndex = drinkSpriteTileByType[type];
  if (illustration) {
    button.dataset.categoryArt = 'illustration';
    button.style.backgroundImage = 'url("' + illustration + '")';
    button.style.backgroundSize = 'cover';
    button.style.backgroundPosition = 'center';
  } else {
    if (!Number.isInteger(imageIndex) || imageIndex < 0 || imageIndex >= 28) throw new Error('Missing drink category image for ' + type);
    const spriteColumn = imageIndex % 4;
    const spriteRow = Math.floor(imageIndex / 4);
    button.dataset.categoryArt = 'sprite';
    button.style.backgroundImage = 'url("' + drinkCategorySprite + '")';
    button.style.backgroundSize = '400% 700%';
    button.style.backgroundPosition = (spriteColumn * 100 / 3) + '% ' + (spriteRow * 100 / 6) + '%';
  }
  button.innerHTML = '<span><strong>' + escapeMenuText(type) + '</strong><small>Browse category</small></span>';
  drinkTypeNavButtons.set(type, button);
  drinkTypeNav.appendChild(button);
});

document.querySelectorAll('[data-menu-path]').forEach(button => button.addEventListener('click', () => {
  const page = button.dataset.menuPath === 'food' ? 'food-menu.html' : 'drinks-menu.html';
  window.location.href = page;
}));
const menuBack = document.querySelector('[data-menu-back]');
if (menuBack) menuBack.addEventListener('click', () => {
  if (document.body.dataset.menuPage === 'food' || document.body.dataset.menuPage === 'drinks') {
    window.location.href = 'menu.html';
    return;
  }
  menuContent.hidden = true;
  menuGateway.hidden = false;
  window.activeMenuPath = 'gateway';
  menuGateway.scrollIntoView({ behavior: 'smooth', block: 'center' });
  menuGateway.querySelector('[data-menu-path="food"]').focus({ preventScroll: true });
});
foodTabs.forEach(tab => tab.addEventListener('click', () => {
  const category = tab.dataset.category;
  setFoodActive(category);
  const section = category === 'all' ? menuGrid.querySelector('[data-menu-section]') : menuGrid.querySelector('[data-menu-section="' + category + '"]');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}));
drinkTypeNavButtons.forEach((button, type) => button.addEventListener('click', () => {
  setDrinkActive(type);
  const section = type === 'all' ? menuGrid.querySelector('[data-drink-type]') : menuGrid.querySelector('[data-drink-type="' + type + '"]');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}));
const initialMenuPage = document.body.dataset.menuPage || 'gateway';
if (initialMenuPage === 'food' || initialMenuPage === 'drinks') {
  selectMenuPath(initialMenuPage);
} else {
  window.activeMenuPath = 'gateway';
}
document.querySelectorAll('a[href="#menu"]').forEach(link => link.addEventListener('click', () => {
  if (window.activeMenuPath === 'gateway') return;
  menuContent.hidden = true;
  menuGateway.hidden = false;
  window.activeMenuPath = 'gateway';
}));
document.addEventListener('click', event => { const button = event.target.closest('.quick-fab-toggle'); if (!button) return; const fab = button.closest('.quick-fab'); const open = fab.classList.toggle('is-open'); button.setAttribute('aria-expanded', String(open)); button.setAttribute('aria-label', open ? 'Close quick actions' : 'Open quick actions'); }); document.addEventListener('click', event => { const link = event.target.closest('.quick-fab-actions a'); if (!link) return; const fab = link.closest('.quick-fab'); const button = fab.querySelector('.quick-fab-toggle'); fab.classList.remove('is-open'); button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-label', 'Open quick actions'); });

document.addEventListener('click', event => { const speedDial = document.querySelector('.speed-dial'); if (speedDial && !event.target.closest('.speed-dial')) { speedDial.classList.remove('is-open'); const toggle = speedDial.querySelector('.speed-dial-toggle'); const actions = speedDial.querySelector('.speed-dial-actions'); toggle.setAttribute('aria-expanded', 'false'); actions.setAttribute('aria-hidden', 'true'); } }); document.addEventListener('keydown', event => { if (event.key !== 'Escape') return; const speedDial = document.querySelector('.speed-dial'); if (!speedDial) return; speedDial.classList.remove('is-open'); speedDial.querySelector('.speed-dial-toggle').setAttribute('aria-expanded', 'false'); speedDial.querySelector('.speed-dial-actions').setAttribute('aria-hidden', 'true'); });

const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const root = document.documentElement;
function syncHeaderHeight() { root.style.setProperty('--site-header-height', header.getBoundingClientRect().height + 'px'); }
function updateHeader() { header.classList.toggle('scrolled', window.scrollY > 30); requestAnimationFrame(syncHeaderHeight); }
syncHeaderHeight();
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', syncHeaderHeight, { passive: true });
toggle.addEventListener('click', () => { const open = header.classList.toggle('menu-open'); toggle.setAttribute('aria-expanded', String(open)); requestAnimationFrame(syncHeaderHeight); });
document.querySelectorAll('.mobile-nav a').forEach(link => link.addEventListener('click', () => { header.classList.remove('menu-open'); toggle.setAttribute('aria-expanded', 'false'); }));
