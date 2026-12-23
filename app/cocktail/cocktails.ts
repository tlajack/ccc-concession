export type Cocktail = {
  name: string;
  note?: string;
  subtitle?: string;
  image: string;
  ingredients: string[];
};

export const cocktails: Cocktail[] = [
  {
    name: 'Bar Down',
    image: '/images/cocktail-bar-down.png',
    ingredients: [
      'Casamigos Blanco',
      'Blue Curaçao',
      'Lemonade',
      'Sprite',
      'Garnish Lemon and Lime',
    ],
  },
  {
    name: 'Neon Vibe',
    image: '/images/cocktail-neon-vibe.png',
    ingredients: [
      'Smirnoff Pink Lemonade',
      'Lemonade',
      'Sprite',
      'Grenadine',
      'Garnish Lemon and Lime',
    ],
  },
  {
    name: 'Crown & Sceptre',
    image: '/images/cocktail-crown-and-sceptre.png',
    ingredients: [
      'Fresh Mint Leaves',
      'Crown Royal',
      'Simple Syrup',
      'Real Lime Juice',
      'Lemonade',
      'Lime Wedge',
    ],
  },
  {
    name: 'Casa Paloma',
    image: '/images/cocktail-casa-paloma.png',
    ingredients: [
      'Casamigos Reposado',
      'Pink Grapefruit Juice',
      'Simple Syrup',
      'Real Lime Juice',
      'Grapefruit Wedge',
    ],
  },
  {
    name: 'Agave Heat',
    note: '(Mocktail)',
    image: '/images/cocktail-agave-heat.png',
    ingredients: [
      'Seedlip Notas De Agave',
      'Passion Fruit Juice',
      'Ginger Beer',
      'Garnish Lemon and Lime',
    ],
  },
  {
    name: 'Great Canadian Caesar',
    subtitle: 'Non-alcoholic version available',
    image: '/images/cocktail-great-canadian-caesar.png',
    ingredients: [
      'Smirnoff Vodka',
      'Matt & Steve’s Caesar Mix',
      'Matt & Steve’s Extreme Bean',
    ],
  },
];
