# Amazon Storefront UI Demo

A Next.js storefront-interface prototype exploring product discovery, product detail pages, cart interactions, and checkout-oriented UI flows.

## Technology

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Radix UI components and Lucide icons
- Zustand for client-side state

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create a production build with:

```bash
npm run build
npm start
```

Run static linting with:

```bash
npm run lint
```

## Scope and limitations

This repository is a storefront UI/demo project. Product listings, cart state, and checkout screens must not be interpreted as a live Amazon integration, real inventory, payment processing, order fulfillment, or production commerce backend. Do not enter real payment or personal information.

## Repository structure

- `app/`: Next.js routes and page layouts
- `components/`: storefront and shared UI components
- `package.json`: scripts and dependencies

## License and branding

This is an independent educational interface project and is not affiliated with or endorsed by Amazon.
