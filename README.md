<p align="center">
  <img src="docs/courier.svg" height="180" alt="Courier with a bag of food" />
</p>

<h1 align="center">Food delivery app backend</h1>

API, database and product images for my food delivery app. The mobile app is written in React Native (Expo) and lives in a separate project.

Orders aren't finished yet. There is a table for them, but no endpoints.

## Tech stack

<table>
  <tr>
    <td align="center" width="90"><img src="https://skillicons.dev/icons?i=ts" width="48" height="48" alt="TypeScript" /><br /><sub><b>TypeScript</b></sub></td>
    <td align="center" width="90"><img src="https://skillicons.dev/icons?i=nodejs" width="48" height="48" alt="Node.js" /><br /><sub><b>Node.js</b></sub></td>
    <td align="center" width="90"><img src="https://skillicons.dev/icons?i=nestjs" width="48" height="48" alt="NestJS" /><br /><sub><b>NestJS</b></sub></td>
    <td align="center" width="90"><img src="https://skillicons.dev/icons?i=prisma" width="48" height="48" alt="Prisma" /><br /><sub><b>Prisma</b></sub></td>
    <td align="center" width="90"><img src="https://skillicons.dev/icons?i=postgres" width="48" height="48" alt="PostgreSQL" /><br /><sub><b>PostgreSQL</b></sub></td>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/jsonwebtokens/D63AFF" width="48" height="48" alt="JWT" /><br /><sub><b>JWT</b></sub></td>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/passport/34E27A" width="48" height="48" alt="Passport" /><br /><sub><b>Passport</b></sub></td>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/oxc/00B8B0" width="48" height="48" alt="Oxlint" /><br /><sub><b>Oxlint</b></sub></td>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/prettier/F7B93E" width="48" height="48" alt="Prettier" /><br /><sub><b>Prettier</b></sub></td>
  </tr>
</table>

## How to run it

You need PostgreSQL and Node.js (I use Node 24).

Install the packages:

```bash
npm install
```

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/delivery-app?schema=public"
JWT_SECRET="any long random string"
```

Then generate the Prisma client, create the tables and add the menu:

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

Start the server:

```bash
npm run start:dev
```

The API runs at http://localhost:4200/api. To change the port, set `PORT` in `.env`.

## Menu data

`npm run db:seed` adds 27 products in 8 categories: burgers, fries, coffee, drinks, pizza, sushi, salads and desserts. You can run it again safely, but it resets any changes made to these products.

To add a product, put its picture into `uploads/products`, describe it in `prisma/seed-data.ts` and run the seed again.

## API

Every route starts with `/api`. Routes marked "yes" in the Auth column need an `Authorization: Bearer <accessToken>` header.

| Method | Route                                 | Auth | Description                              |
| ------ | ------------------------------------- | ---- | ---------------------------------------- |
| POST   | `/auth/register`                      |      | Register (`email`, `password`, `name`)   |
| POST   | `/auth/login`                         |      | Log in (`email`, `password`)             |
| POST   | `/auth/login/access-token`            |      | Get new tokens (`refreshToken`)          |
| GET    | `/users/profile`                      | yes  | Current user profile                     |
| PATCH  | `/users/profile/favorites/:productId` | yes  | Add or remove a favorite product         |
| GET    | `/category`                           |      | All categories                           |
| GET    | `/category/by-id/:id`                 |      | Category by id                           |
| GET    | `/category/by-slug/:slug`             |      | Category by slug                         |
| POST   | `/category`                           | yes  | Create a category                        |
| PUT    | `/category/:id`                       | yes  | Update a category                        |
| DELETE | `/category/:id`                       | yes  | Delete a category                        |
| GET    | `/product`                            |      | All products, search with `?searchTerm=` |
| GET    | `/product/by-id/:id`                  |      | Product by id                            |
| GET    | `/product/by-slug/:slug`              |      | Product by slug                          |
| GET    | `/product/by-category/:categorySlug`  |      | Products of a category                   |
| POST   | `/product`                            | yes  | Create a product                         |
| PUT    | `/product/:id`                        | yes  | Update a product                         |
| DELETE | `/product/:id`                        | yes  | Delete a product                         |

Images are served without the `/api` prefix, for example `/uploads/products/latte.png`.
