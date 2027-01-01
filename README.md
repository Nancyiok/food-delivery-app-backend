<p align="center">
  <img src="docs/courier.svg" height="180" alt="Courier with a bag of food" />
</p>

<h1 align="center">Food delivery app backend</h1>

API, database and product images for my food delivery app. The mobile app is written in React Native (Expo) and lives in a separate project.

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
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/stripe/635BFF" width="48" height="48" alt="Stripe" /><br /><sub><b>Stripe</b></sub></td>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/swagger/85EA2D" width="48" height="48" alt="Swagger" /><br /><sub><b>Swagger</b></sub></td>
  </tr>
</table>

Passwords are hashed with Argon2, and request data is checked with class-validator.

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
STRIPE_SECRET_KEY="secret key from your Stripe dashboard"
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

All endpoints are described in Swagger at http://localhost:4200/api/docs. To call protected routes there, log in, click "Authorize" and paste the `accessToken`.

Images are served without the `/api` prefix, for example `/uploads/products/latte.png`.
