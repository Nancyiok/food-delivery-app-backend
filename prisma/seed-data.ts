export interface SeedProduct {
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface SeedCategory {
  name: string;
  image: string;
  products: SeedProduct[];
}

export const categories: SeedCategory[] = [
  {
    name: 'Burgers',
    image: '/uploads/categories/burger.png',
    products: [
      {
        name: 'Chicken Burger',
        description:
          'Crispy chicken fillet with creamy sauce, tomato and fresh lettuce in a soft toasted bun.',
        price: 9,
        image: '/uploads/products/chicken-burger.png',
      },
      {
        name: 'Double Cheeseburger',
        description:
          'Two beef patties with melted cheese, pickles, shredded lettuce and burger sauce in a sesame bun.',
        price: 11,
        image: '/uploads/products/double-cheeseburger.png',
      },
      {
        name: 'Sesame Burger',
        description:
          'Grilled patty with red onion, lettuce and spicy orange sauce in a bun with black and white sesame.',
        price: 10,
        image: '/uploads/products/sesame-burger.png',
      },
    ],
  },
  {
    name: 'Fries',
    image: '/uploads/categories/fries.png',
    products: [
      {
        name: 'French Fries',
        description: 'Classic golden potato fries with a pinch of sea salt.',
        price: 4,
        image: '/uploads/products/french-fries.png',
      },
      {
        name: 'Fries with Sauce',
        description:
          'Thin seasoned fries with herbs, served with a creamy white dip.',
        price: 5,
        image: '/uploads/products/fries-with-sauce.png',
      },
      {
        name: 'Sweet Potato Fries',
        description:
          'Sweet potato sticks fried until dark and crispy, lightly salted.',
        price: 6,
        image: '/uploads/products/sweet-potato-fries.png',
      },
    ],
  },
  {
    name: 'Coffee',
    image: '/uploads/categories/coffee.png',
    products: [
      {
        name: 'Cappuccino',
        description:
          'Espresso with steamed milk and a thick layer of milk foam.',
        price: 4,
        image: '/uploads/products/cappuccino.png',
      },
      {
        name: 'Latte',
        description:
          'Layered espresso and steamed milk topped with whipped cream and cinnamon.',
        price: 5,
        image: '/uploads/products/latte.png',
      },
      {
        name: 'Iced Latte',
        description: 'Chilled espresso with cold milk poured over ice.',
        price: 5,
        image: '/uploads/products/iced-latte.png',
      },
      {
        name: 'Mocha',
        description:
          'Espresso with hot chocolate and milk, topped with whipped cream and cocoa.',
        price: 5,
        image: '/uploads/products/mocha.png',
      },
      {
        name: 'Coffee with Milk',
        description: 'Freshly brewed black coffee with a splash of warm milk.',
        price: 3,
        image: '/uploads/products/coffee-with-milk.png',
      },
    ],
  },
  {
    name: 'Drinks',
    image: '/uploads/categories/drinks.png',
    products: [
      {
        name: 'Lemonade',
        description: 'Homemade lemonade with lemon, mint and ice.',
        price: 4,
        image: '/uploads/products/lemonade.png',
      },
      {
        name: 'Raspberry Lemonade',
        description: 'Frothy lemonade with raspberry puree and fresh mint.',
        price: 5,
        image: '/uploads/products/raspberry-lemonade.png',
      },
      {
        name: 'Mojito',
        description: 'Non-alcoholic mojito with lime, mint, soda and ice.',
        price: 6,
        image: '/uploads/products/mojito.png',
      },
      {
        name: 'Orange Juice',
        description: 'Freshly squeezed orange juice with a slice of lemon.',
        price: 4,
        image: '/uploads/products/orange-juice.png',
      },
    ],
  },
  {
    name: 'Pizza',
    image: '/uploads/categories/pizza.png',
    products: [
      {
        name: 'Margherita Pizza',
        description:
          'Thin crust pizza with tomato sauce, mozzarella and fresh basil.',
        price: 12,
        image: '/uploads/products/margherita-pizza.png',
      },
      {
        name: 'Pepperoni Pizza',
        description:
          'Pizza with pepperoni, melted cheese and a crispy, well baked crust.',
        price: 14,
        image: '/uploads/products/pepperoni-pizza.png',
      },
      {
        name: 'Veggie Pizza Slice',
        description: 'A big slice with mushrooms, peppers, olives and onion.',
        price: 5,
        image: '/uploads/products/veggie-pizza-slice.png',
      },
    ],
  },
  {
    name: 'Sushi',
    image: '/uploads/categories/sushi.png',
    products: [
      {
        name: 'Salmon Nigiri',
        description: 'Fresh salmon on sushi rice.',
        price: 7,
        image: '/uploads/products/salmon-nigiri.png',
      },
      {
        name: 'Eel Nigiri',
        description:
          'Grilled eel on rice with sweet sauce, sesame and a strip of nori.',
        price: 8,
        image: '/uploads/products/eel-nigiri.png',
      },
      {
        name: 'California Rolls',
        description: 'Four rice rolls served with pickled ginger and wasabi.',
        price: 9,
        image: '/uploads/products/california-rolls.png',
      },
    ],
  },
  {
    name: 'Salads',
    image: '/uploads/categories/salad.png',
    products: [
      {
        name: 'Greek Salad',
        description:
          'Tomatoes, cucumber, green pepper, red onion and olives topped with feta and oregano.',
        price: 8,
        image: '/uploads/products/greek-salad.png',
      },
      {
        name: 'Chicken Caesar Salad',
        description:
          'Romaine lettuce with grilled chicken, bacon and parmesan.',
        price: 9,
        image: '/uploads/products/chicken-caesar-salad.png',
      },
      {
        name: 'Caprese Skewers',
        description: 'Cherry tomatoes, mini mozzarella and basil on skewers.',
        price: 8,
        image: '/uploads/products/caprese-skewers.png',
      },
    ],
  },
  {
    name: 'Desserts',
    image: '/uploads/categories/dessert.png',
    products: [
      {
        name: 'Cheesecake',
        description:
          'A slice of cheesecake topped with a strawberry and fresh mint.',
        price: 6,
        image: '/uploads/products/cheesecake.png',
      },
      {
        name: 'Glazed Donut',
        description: 'Classic donut covered in sugar glaze.',
        price: 3,
        image: '/uploads/products/glazed-donut.png',
      },
      {
        name: 'Sprinkle Donut',
        description:
          'Donut with chocolate frosting, white icing and colorful sprinkles.',
        price: 4,
        image: '/uploads/products/sprinkle-donut.png',
      },
    ],
  },
];
