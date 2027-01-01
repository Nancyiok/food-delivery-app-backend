import { Prisma } from '../generated/prisma/client.js';

export const commonScopes = {
  byId: (id: string) => ({ where: { id } }),
  newestFirst: () => ({
    orderBy: { createdAt: Prisma.SortOrder.desc },
  }),
};

export const categoryScopes = {
  ...commonScopes,
  bySlug: (slug: string) => ({ where: { slug } }),
};

export const productScopes = {
  ...commonScopes,
  bySlug: (slug: string) => ({ where: { slug } }),
  byCategorySlug: (slug: string) => ({ where: { category: { slug } } }),
  bySearchTerm: (searchTerm: string) => {
    const filter = {
      contains: searchTerm,
      mode: Prisma.QueryMode.insensitive,
    };

    return { where: { OR: [{ name: filter }, { description: filter }] } };
  },
  withCategory: () => ({ include: { category: true as const } }),
};

export const userScopes = {
  ...commonScopes,
  byEmail: (email: string) => ({ where: { email } }),
  withoutPassword: () => ({ omit: { password: true as const } }),
  withFavorites: () => ({
    include: { favorites: productScopes.withCategory() },
  }),
};

export const orderScopes = {
  ...commonScopes,
  byUserId: (userId: string) => ({ where: { userId } }),
  withItems: () => ({
    include: {
      items: { include: { product: productScopes.withCategory() } },
    },
  }),
};

export type ProductWithCategory = Prisma.ProductGetPayload<
  ReturnType<typeof productScopes.withCategory>
>;

export type UserWithFavorites = Prisma.UserGetPayload<
  ReturnType<typeof userScopes.withoutPassword> &
    ReturnType<typeof userScopes.withFavorites>
>;

export type OrderWithItems = Prisma.OrderGetPayload<
  ReturnType<typeof orderScopes.withItems>
>;
