export interface MenuItem { name: string; price: string; description?: string; image?: string; }
export interface MenuCategory { title: string; items: MenuItem[]; }

// Supporting food photography sourced from Unsplash (unsplash.com).
// These are illustrative third-party images, NOT verified photographs of
// Smash Brothers Florida's actual food. They give customers an attractive
// visual understanding of each menu item until official photography is supplied.
// All images are free to use under the Unsplash License.
export const menuImages: Record<string, string> = {
  // BURGERS
  'Single w/ Cheese': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  'Double w/ Cheese': 'https://images.unsplash.com/photo-1571054915168-d73c4960e2c9?auto=format&fit=crop&w=800&q=80',
  'Triple w/ Cheese': 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
  'Swamp Burger': 'https://images.unsplash.com/photo-1529275667872-8a98e5595c8d?auto=format&fit=crop&w=800&q=80',
  'Honey Glazed Jalapeno, Bacon, & Onion Burger': 'https://images.unsplash.com/photo-1523053045287-2d3293e97241?auto=format&fit=crop&w=800&q=80',
  'Smashed Cuban': 'https://images.unsplash.com/photo-1565299624946-b28f4cda0ae3?auto=format&fit=crop&w=800&q=80',
  'BBQ Cheddar Burger': 'https://images.unsplash.com/photo-1560807683-166d3ed61da4?auto=format&fit=crop&w=800&q=80',

  // NON BURGERS
  'Pork Sandwich': 'https://images.unsplash.com/photo-1528373213827-f02bc5f6d6f2?auto=format&fit=crop&w=800&q=80',
  'Big Cheesy Pig Bowl': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  'Fry or Tot Bowl': 'https://images.unsplash.com/photo-1534084446970-e52b97548523?auto=format&fit=crop&w=800&q=80',
  'B.L.T.': 'https://images.unsplash.com/photo-1524745874482-5c8f8b2f9c30?auto=format&fit=crop&w=800&q=80',

  // SIDES
  'Fries': 'https://images.unsplash.com/photo-1573081040418-598877b9c32d?auto=format&fit=crop&w=800&q=80',
  'Tots': 'https://images.unsplash.com/photo-1601051054647-0926b16826f8?auto=format&fit=crop&w=800&q=80',
  'Onion Rings': 'https://images.unsplash.com/photo-1543613683-f2088522306c?auto=format&fit=crop&w=800&q=80',
  'Loaded Fries': 'https://images.unsplash.com/photo-1559338352-b0c88627775e?auto=format&fit=crop&w=800&q=80',
  'Loaded Tots': 'https://images.unsplash.com/photo-1591734511678-5978434390e7?auto=format&fit=crop&w=800&q=80',
  'Pretzels W/ Beer Cheese': 'https://images.unsplash.com/photo-1585574441573-b577978e2a9e?auto=format&fit=crop&w=800&q=80',

  // DRINKS
  'Drinks': 'https://images.unsplash.com/photo-1562967889-845b1f7b466f?auto=format&fit=crop&w=800&q=80',

  // COMBOS
  'Side & Drink': 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  'Loaded Side & Drink': 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80',
} as const;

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
