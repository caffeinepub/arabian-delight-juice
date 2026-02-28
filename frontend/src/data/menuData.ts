export interface MenuItemData {
  id: string;
  itemNumber: string;
  name: string;
  category: string;
  price: number;
  addOns: { name: string; extraPrice: number }[];
}

const juiceAddOns = [
  { name: 'With Ice Cream', extraPrice: 30 },
  { name: 'With Dry Fruits', extraPrice: 30 },
];

const shakeAddOns = [
  { name: 'With Ice Cream', extraPrice: 30 },
  { name: 'With Dry Fruits', extraPrice: 30 },
];

export const MENU_CATEGORIES = [
  'Fresh Juices',
  'Ice Creams',
  'Milk Shakes',
  'Mojito Mocktails',
  'Special Milkshakes',
  'Special Kunafa Treats',
  'Falooda',
  'Brownies',
  'Specials',
  'Fruit Salads',
  'Veg Starters',
  'Veg Chinese Main',
  'Non-Veg Starters',
  'Non-Veg Chinese',
] as const;

export const MENU_DATA: MenuItemData[] = [
  // Fresh Juices
  { id: 'j001', itemNumber: '001', name: 'Avocado Honey', category: 'Fresh Juices', price: 100, addOns: juiceAddOns },
  { id: 'j002', itemNumber: '002', name: 'Dragon Fruit', category: 'Fresh Juices', price: 80, addOns: juiceAddOns },
  { id: 'j003', itemNumber: '003', name: 'Pomegranate', category: 'Fresh Juices', price: 70, addOns: juiceAddOns },
  { id: 'j004', itemNumber: '004', name: 'Banana', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j005', itemNumber: '005', name: 'Mango', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j006', itemNumber: '006', name: 'Beetroot', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j007', itemNumber: '007', name: 'Karbuja', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j008', itemNumber: '008', name: 'Sapota', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j009', itemNumber: '009', name: 'Orange', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j010', itemNumber: '010', name: 'Papita', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j011', itemNumber: '011', name: 'Pineapple', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j012', itemNumber: '012', name: 'Grapes', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j013', itemNumber: '013', name: 'Watermelon', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j014', itemNumber: '014', name: 'Apple', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j015', itemNumber: '015', name: 'Mosambi', category: 'Fresh Juices', price: 50, addOns: juiceAddOns },
  { id: 'j016', itemNumber: '016', name: 'Anjeer', category: 'Fresh Juices', price: 60, addOns: juiceAddOns },
  { id: 'j017', itemNumber: '017', name: 'All Mix Fruit Juice', category: 'Fresh Juices', price: 60, addOns: juiceAddOns },

  // Ice Creams
  { id: 'ic020', itemNumber: '020', name: 'American Nuts', category: 'Ice Creams', price: 80, addOns: [] },
  { id: 'ic021', itemNumber: '021', name: 'Vanilla', category: 'Ice Creams', price: 70, addOns: [] },
  { id: 'ic022', itemNumber: '022', name: 'Butter Scotch', category: 'Ice Creams', price: 70, addOns: [] },
  { id: 'ic023', itemNumber: '023', name: 'Strawberry', category: 'Ice Creams', price: 70, addOns: [] },
  { id: 'ic024', itemNumber: '024', name: 'Chocolate', category: 'Ice Creams', price: 70, addOns: [] },
  { id: 'ic025', itemNumber: '025', name: 'Mango', category: 'Ice Creams', price: 70, addOns: [] },

  // Milk Shakes
  { id: 'ms027', itemNumber: '027', name: 'Nutella', category: 'Milk Shakes', price: 140, addOns: shakeAddOns },
  { id: 'ms028', itemNumber: '028', name: 'KitKat', category: 'Milk Shakes', price: 100, addOns: shakeAddOns },
  { id: 'ms029', itemNumber: '029', name: 'Brownie', category: 'Milk Shakes', price: 100, addOns: shakeAddOns },
  { id: 'ms030', itemNumber: '030', name: 'Oreo', category: 'Milk Shakes', price: 100, addOns: shakeAddOns },
  { id: 'ms031', itemNumber: '031', name: 'Oreo Banana', category: 'Milk Shakes', price: 100, addOns: shakeAddOns },
  { id: 'ms032', itemNumber: '032', name: 'Vanilla', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },
  { id: 'ms033', itemNumber: '033', name: 'Butter Scotch', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },
  { id: 'ms034', itemNumber: '034', name: 'Chocolate', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },
  { id: 'ms035', itemNumber: '035', name: 'Apple', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },
  { id: 'ms036', itemNumber: '036', name: 'Pineapple', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },
  { id: 'ms037', itemNumber: '037', name: 'Mango', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },
  { id: 'ms038', itemNumber: '038', name: 'Banana', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },
  { id: 'ms039', itemNumber: '039', name: 'Kiwi', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },
  { id: 'ms040', itemNumber: '040', name: 'Strawberry', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },
  { id: 'ms041', itemNumber: '041', name: 'Anjeer', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },
  { id: 'ms042', itemNumber: '042', name: 'Cold Coffee', category: 'Milk Shakes', price: 80, addOns: shakeAddOns },

  // Mojito Mocktails
  { id: 'mo044', itemNumber: '044', name: 'Virgin Mojito', category: 'Mojito Mocktails', price: 80, addOns: [] },
  { id: 'mo045', itemNumber: '045', name: 'Blue Curacao Mojito', category: 'Mojito Mocktails', price: 80, addOns: [] },
  { id: 'mo046', itemNumber: '046', name: 'Lime & Mint Mojito', category: 'Mojito Mocktails', price: 70, addOns: [] },
  { id: 'mo047', itemNumber: '047', name: 'Strawberry Mojito', category: 'Mojito Mocktails', price: 70, addOns: [] },
  { id: 'mo048', itemNumber: '048', name: 'Litchi Mojito', category: 'Mojito Mocktails', price: 70, addOns: [] },
  { id: 'mo049', itemNumber: '049', name: 'Orange Mojito', category: 'Mojito Mocktails', price: 70, addOns: [] },
  { id: 'mo050', itemNumber: '050', name: 'Rose Mojito', category: 'Mojito Mocktails', price: 70, addOns: [] },
  { id: 'mo051', itemNumber: '051', name: 'Mango Mojito', category: 'Mojito Mocktails', price: 70, addOns: [] },
  { id: 'mo052', itemNumber: '052', name: 'Kala Khatta Mojito', category: 'Mojito Mocktails', price: 70, addOns: [] },
  { id: 'mo053', itemNumber: '053', name: 'Green Apple Mojito', category: 'Mojito Mocktails', price: 70, addOns: [] },
  { id: 'mo054', itemNumber: '054', name: 'Falsa Mojito', category: 'Mojito Mocktails', price: 70, addOns: [] },

  // Special Milkshakes
  { id: 'sm055', itemNumber: '055', name: 'Avocado Dates', category: 'Special Milkshakes', price: 130, addOns: shakeAddOns },
  { id: 'sm056', itemNumber: '056', name: 'Black Current', category: 'Special Milkshakes', price: 130, addOns: shakeAddOns },
  { id: 'sm057', itemNumber: '057', name: 'Mulberry', category: 'Special Milkshakes', price: 120, addOns: shakeAddOns },
  { id: 'sm058', itemNumber: '058', name: 'Black Jamun', category: 'Special Milkshakes', price: 120, addOns: shakeAddOns },
  { id: 'sm059', itemNumber: '059', name: 'Pink Guava', category: 'Special Milkshakes', price: 100, addOns: shakeAddOns },
  { id: 'sm060', itemNumber: '060', name: 'Custard Apple', category: 'Special Milkshakes', price: 100, addOns: shakeAddOns },
  { id: 'sm061', itemNumber: '061', name: 'Elite Milkshake', category: 'Special Milkshakes', price: 100, addOns: shakeAddOns },

  // Special Kunafa Treats
  { id: 'ku062', itemNumber: '062', name: 'Arabian Kunafa', category: 'Special Kunafa Treats', price: 220, addOns: [] },
  { id: 'ku063', itemNumber: '063', name: 'Lotus Biscoff Kunafa', category: 'Special Kunafa Treats', price: 300, addOns: [] },
  { id: 'ku064', itemNumber: '064', name: 'Nutella Kunafa', category: 'Special Kunafa Treats', price: 300, addOns: [] },

  // Falooda
  { id: 'fa070', itemNumber: '070', name: 'Falooda', category: 'Falooda', price: 80, addOns: [] },
  { id: 'fa071', itemNumber: '071', name: 'Extra Dry Fruit Falooda', category: 'Falooda', price: 100, addOns: [] },
  { id: 'fa072', itemNumber: '072', name: 'Mango Malai Falooda', category: 'Falooda', price: 130, addOns: [] },
  { id: 'fa073', itemNumber: '073', name: 'Rabdi Falooda', category: 'Falooda', price: 120, addOns: [] },
  { id: 'fa074', itemNumber: '074', name: 'Kulfi Falooda', category: 'Falooda', price: 140, addOns: [] },
  { id: 'fa075', itemNumber: '075', name: 'Chocolate Falooda', category: 'Falooda', price: 100, addOns: [] },

  // Brownies
  { id: 'br076', itemNumber: '076', name: 'Sizzling Brownie', category: 'Brownies', price: 150, addOns: [] },
  { id: 'br077', itemNumber: '077', name: 'Death by Chocolate (DBC)', category: 'Brownies', price: 180, addOns: [] },

  // Specials
  { id: 'sp065', itemNumber: '065', name: 'Shahtoot Malai', category: 'Specials', price: 150, addOns: [{ name: 'Extra Malai', extraPrice: 40 }] },
  { id: 'sp066', itemNumber: '066', name: 'Coconut Punch', category: 'Specials', price: 150, addOns: [] },
  { id: 'sp066b', itemNumber: '066B', name: 'Mango Coconut Punch', category: 'Specials', price: 180, addOns: [] },
  { id: 'sp067', itemNumber: '067', name: 'Sitaphal Malai', category: 'Specials', price: 180, addOns: [{ name: 'Extra Malai', extraPrice: 40 }] },
  { id: 'sp068', itemNumber: '068', name: 'Muskmelon Punch', category: 'Specials', price: 150, addOns: [] },
  { id: 'sp069', itemNumber: '069', name: 'Mango Malai', category: 'Specials', price: 150, addOns: [{ name: 'Extra Malai', extraPrice: 40 }] },

  // Fruit Salads
  { id: 'fs078', itemNumber: '078', name: 'Matka Fruit Salad', category: 'Fruit Salads', price: 120, addOns: [] },
  { id: 'fs079', itemNumber: '079', name: 'Matka Dry Fruit Salad', category: 'Fruit Salads', price: 150, addOns: [] },
  { id: 'fs080', itemNumber: '080', name: 'Matka Malai Fruit Salad', category: 'Fruit Salads', price: 160, addOns: [{ name: 'Extra Malai', extraPrice: 40 }] },
  { id: 'fs081', itemNumber: '081', name: 'Arabian Delight Special Salad (1 person)', category: 'Fruit Salads', price: 650, addOns: [] },

  // Veg Starters
  { id: 'vs082', itemNumber: '082', name: 'Manchuria', category: 'Veg Starters', price: 110, addOns: [] },
  { id: 'vs083', itemNumber: '083', name: 'Paneer Chilly', category: 'Veg Starters', price: 150, addOns: [] },
  { id: 'vs084', itemNumber: '084', name: 'Paneer 65', category: 'Veg Starters', price: 170, addOns: [] },
  { id: 'vs085', itemNumber: '085', name: 'Pepper Paneer', category: 'Veg Starters', price: 180, addOns: [] },
  { id: 'vs086', itemNumber: '086', name: 'Hariyali Paneer', category: 'Veg Starters', price: 150, addOns: [] },
  { id: 'vs087', itemNumber: '087', name: 'Schezwan Paneer Dry', category: 'Veg Starters', price: 160, addOns: [] },
  { id: 'vs088', itemNumber: '088', name: 'French Fries', category: 'Veg Starters', price: 100, addOns: [] },

  // Veg Chinese Main
  { id: 'vc089', itemNumber: '089', name: 'Fried Rice', category: 'Veg Chinese Main', price: 90, addOns: [] },
  { id: 'vc090', itemNumber: '090', name: 'Schezwan Fried Rice', category: 'Veg Chinese Main', price: 100, addOns: [] },
  { id: 'vc091', itemNumber: '091', name: 'Manchurian Rice', category: 'Veg Chinese Main', price: 100, addOns: [] },
  { id: 'vc092', itemNumber: '092', name: 'Schezwan Manchurian Rice', category: 'Veg Chinese Main', price: 120, addOns: [] },
  { id: 'vc093', itemNumber: '093', name: 'Lemon Rice', category: 'Veg Chinese Main', price: 90, addOns: [] },
  { id: 'vc094', itemNumber: '094', name: 'Jeera Rice', category: 'Veg Chinese Main', price: 90, addOns: [] },
  { id: 'vc095', itemNumber: '095', name: 'Noodles', category: 'Veg Chinese Main', price: 80, addOns: [] },
  { id: 'vc096', itemNumber: '096', name: 'Tomato Rice', category: 'Veg Chinese Main', price: 90, addOns: [] },
  { id: 'vc097', itemNumber: '097', name: 'Onion & Chilli Fried Rice', category: 'Veg Chinese Main', price: 100, addOns: [] },
  { id: 'vc098', itemNumber: '098', name: 'Kaju Fried Rice', category: 'Veg Chinese Main', price: 130, addOns: [] },
  { id: 'vc099', itemNumber: '099', name: 'Soft Noodles', category: 'Veg Chinese Main', price: 80, addOns: [] },
  { id: 'vc100', itemNumber: '100', name: 'Schezwan Soft Noodles', category: 'Veg Chinese Main', price: 90, addOns: [] },
  { id: 'vc101', itemNumber: '101', name: 'Gobi Fried Rice', category: 'Veg Chinese Main', price: 100, addOns: [] },
  { id: 'vc102', itemNumber: '102', name: 'Veg Mixed Fried Rice', category: 'Veg Chinese Main', price: 130, addOns: [] },
  { id: 'vc103', itemNumber: '103', name: 'Schezwan Noodles', category: 'Veg Chinese Main', price: 90, addOns: [] },
  { id: 'vc104', itemNumber: '104', name: 'Manchurian Noodles', category: 'Veg Chinese Main', price: 100, addOns: [] },
  { id: 'vc105', itemNumber: '105', name: 'Schezwan Manchurian Noodles', category: 'Veg Chinese Main', price: 100, addOns: [] },

  // Non-Veg Starters
  { id: 'nv106', itemNumber: '106', name: 'Sizzling Chicken', category: 'Non-Veg Starters', price: 210, addOns: [] },
  { id: 'nv107', itemNumber: '107', name: 'Chicken Manchuria', category: 'Non-Veg Starters', price: 199, addOns: [] },
  { id: 'nv108', itemNumber: '108', name: 'Bullet Chicken', category: 'Non-Veg Starters', price: 180, addOns: [] },
  { id: 'nv109', itemNumber: '109', name: 'Garlic Chicken', category: 'Non-Veg Starters', price: 180, addOns: [] },
  { id: 'nv110', itemNumber: '110', name: 'Agra Chicken', category: 'Non-Veg Starters', price: 149, addOns: [] },
  { id: 'nv111', itemNumber: '111', name: 'Chicken Banjar', category: 'Non-Veg Starters', price: 180, addOns: [] },
  { id: 'nv112', itemNumber: '112', name: 'Chicken Hariyali', category: 'Non-Veg Starters', price: 199, addOns: [] },
  { id: 'nv113', itemNumber: '113', name: 'Chicken 65', category: 'Non-Veg Starters', price: 130, addOns: [] },
  { id: 'nv114', itemNumber: '114', name: 'Chicken Manchuria Dry', category: 'Non-Veg Starters', price: 130, addOns: [] },
  { id: 'nv115', itemNumber: '115', name: 'Chilli Chicken', category: 'Non-Veg Starters', price: 130, addOns: [] },
  { id: 'nv116', itemNumber: '116', name: 'Chicken Lollipop', category: 'Non-Veg Starters', price: 150, addOns: [] },
  { id: 'nv117', itemNumber: '117', name: 'Pepper Chicken', category: 'Non-Veg Starters', price: 140, addOns: [] },
  { id: 'nv118', itemNumber: '118', name: 'Egg 65', category: 'Non-Veg Starters', price: 110, addOns: [] },
  { id: 'nv119', itemNumber: '119', name: 'Chicken Majestic', category: 'Non-Veg Starters', price: 270, addOns: [] },
  { id: 'nv120', itemNumber: '120', name: 'Dragon Chicken', category: 'Non-Veg Starters', price: 250, addOns: [] },
  { id: 'nv121', itemNumber: '121', name: 'Chicken 555', category: 'Non-Veg Starters', price: 230, addOns: [] },
  { id: 'nv122', itemNumber: '122', name: 'Egg Manchuria', category: 'Non-Veg Starters', price: 110, addOns: [] },
  { id: 'nv123', itemNumber: '123', name: 'Chilly Prawns', category: 'Non-Veg Starters', price: 150, addOns: [] },
  { id: 'nv124', itemNumber: '124', name: 'Prawns Fries', category: 'Non-Veg Starters', price: 150, addOns: [] },
  { id: 'nv125', itemNumber: '125', name: 'Chicken Leg Piece (Small)', category: 'Non-Veg Starters', price: 80, addOns: [] },

  // Non-Veg Chinese
  { id: 'nc126', itemNumber: '126', name: 'Chicken Noodles', category: 'Non-Veg Chinese', price: 100, addOns: [] },
  { id: 'nc127', itemNumber: '127', name: 'Chicken Schezwan Noodles', category: 'Non-Veg Chinese', price: 110, addOns: [] },
  { id: 'nc128', itemNumber: '128', name: 'Chicken Soft Noodles', category: 'Non-Veg Chinese', price: 100, addOns: [] },
  { id: 'nc129', itemNumber: '129', name: 'Chicken Fried Rice', category: 'Non-Veg Chinese', price: 100, addOns: [] },
  { id: 'nc130', itemNumber: '130', name: 'Chicken Schezwan Fried Rice', category: 'Non-Veg Chinese', price: 110, addOns: [] },
  { id: 'nc131', itemNumber: '131', name: 'Egg Noodles', category: 'Non-Veg Chinese', price: 80, addOns: [] },
  { id: 'nc132', itemNumber: '132', name: 'Egg Schezwan Noodles', category: 'Non-Veg Chinese', price: 90, addOns: [] },
  { id: 'nc133', itemNumber: '133', name: 'Egg Soft Noodles', category: 'Non-Veg Chinese', price: 80, addOns: [] },
  { id: 'nc134', itemNumber: '134', name: 'Egg Fried Rice', category: 'Non-Veg Chinese', price: 90, addOns: [] },
  { id: 'nc135', itemNumber: '135', name: 'Egg Manchurian Fried Rice', category: 'Non-Veg Chinese', price: 100, addOns: [] },
  { id: 'nc136', itemNumber: '136', name: 'Egg Schezwan Fried Rice', category: 'Non-Veg Chinese', price: 80, addOns: [] },
];
