import { Prisma } from '../generated/prisma/client.js';

export const returnCategoryObject = {
  id: true,
  name: true,
  slug: true,
  image: true,
} satisfies Prisma.CategorySelect;

export const returnProductObject = {
  id: true,
  name: true,
  description: true,
  price: true,
  createdAt: true,
  slug: true,
  image: true,
  category: { select: returnCategoryObject },
} satisfies Prisma.ProductSelect;

export const returnUserObject = {
  id: true,
  email: true,
  name: true,
  avatarPath: true,
  password: false,
  phone: true,
  favorites: {
    select: {
      id: true,
      name: true,
      price: true,
      image: true,
      slug: true,
      category: { select: { name: true } },
    },
  },
} satisfies Prisma.UserSelect;

export const includeOrderItems = {
  items: {
    include: {
      product: { select: returnProductObject },
    },
  },
} satisfies Prisma.OrderInclude;
