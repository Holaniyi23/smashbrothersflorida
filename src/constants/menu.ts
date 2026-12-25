export interface MenuItem { name: string; price: string; description?: string; image?: string; }
export interface MenuCategory { title: string; items: MenuItem[]; }

export const menuCategories: MenuCategory[] = [
  {
    title: 'BURGERS',
    items: [
      { name: 'Single w/ Cheese', price: '$10.00', description: 'Add ons: Lettuce, Tomato, Onion, Bacon, Pickles, & Burger Sauce.' },
      { name: 'Double w/ Cheese', price: '$13.00', description: 'Add ons: Lettuce, Tomato, Onion, Bacon, Pickles, & Burger Sauce.' },
      { name: 'Triple w/ Cheese', price: '$15.00', description: 'Add ons: Lettuce, Tomato, Onion, Bacon, Pickles, & Burger Sauce.' },
      { name: 'Swamp Burger', price: '$17.00', description: 'Grilled Jalapeno, Pepper Jack Cheese, Bacon, Cream Cheese, & Burger Sauce.' },
      { name: 'Honey Glazed Jalapeno, Bacon, & Onion Burger', price: '$16.00' },
      { name: 'Smashed Cuban', price: '$17.00', description: 'Sliced Ham, Pulled Pork, Pickles, Mustard, Burger Sauce. With Swiss and American Cheese' },
      { name: 'BBQ Cheddar Burger', price: '$16.00', description: 'BBQ, Bacon, with Cheddar and American Cheese.' },
    ],
  },
  {
    title: 'NON BURGERS',
    items: [
      { name: 'Pork Sandwich', price: '$15.00', description: 'Pulled Pork, Onion Ring, & Pickles.' },
      { name: 'Big Cheesy Pig Bowl', price: '$16.00', description: 'Cheese Fries, BBQ Pulled Pork, & Onion Rings.' },
      { name: 'Fry or Tot Bowl', price: '$17.00', description: 'Fries or Tots W/ Cheese Sauce, Two Patties, Bacon, Onions, & Burger Sauce.' },
      { name: 'B.L.T.', price: '$9.00', description: 'Bacon, Lettuce, Tomato & Burger Sauce. Add ons: Cheese, Pickles, & Jalapenos.' },
    ],
  },
  {
    title: 'SIDES',
    items: [
      { name: 'Fries', price: '$5.00' },
      { name: 'Tots', price: '$5.00' },
      { name: 'Onion Rings', price: '$7.00' },
      { name: 'Loaded Fries', price: '$7.00' },
      { name: 'Loaded Tots', price: '$7.00' },
      { name: 'Pretzels W/ Beer Cheese', price: '$7.00' },
    ],
  },
  {
    title: 'DRINKS',
    items: [{ name: 'Drinks', price: '$2', description: 'Coke, Coke Zero, Diet Coke, Sprite, Water' }],
  },
  {
    title: 'COMBOS',
    items: [
      { name: 'Side & Drink', price: '$6.00' },
      { name: 'Loaded Side & Drink', price: '$8.00' },
    ],
  },
];
