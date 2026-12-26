# Connect Shopify

Shopify then controls products, prices, stock, discounts, orders and customers. The site reads from it and sends shoppers to Shopify's hosted checkout.

1. In Shopify Admin, create the products. Use the options **Color** and **Size** (XS to XXL).
   - To keep the cut-out images, give each product the same handle as in `src/content/catalog.ts`, and use the same colour names (Black, White, Ivory, Washed Charcoal, Forest Green). Products with other handles use their Shopify images.
   - Put each product in a collection with the handle `adventure-awaits`, `gemini`, `pisces-capricorn` or `originals`.
   - Tag a product `new` to show it under New Arrivals. Set the product type to `Essential` for plain tees.
2. Install the **Headless** sales channel, create a storefront, and copy the **private** Storefront API token. Publish the products to that channel.
3. Set `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_TOKEN` in `.env.local` and in your host’s settings. GitHub Pages cannot run this checkout, so the site has to move to a host with a server, such as Vercel or Netlify. The token is only read on the server.
4. Restart. The demo checkout is replaced by "Continue to secure checkout". Product changes appear within 5 minutes.

## Payments

GCash, Maya, cards and cash on delivery are switched on inside Shopify, under Settings > Payments. Choose a provider that supports Philippine merchants and check its current list of methods. Cash on delivery is under manual payment methods. Only enabled methods appear at checkout.

## Not connected yet

- Order history and tracking on this site. Send Shopify's order webhooks to a server route that writes to the `orders` table in Supabase, or link customers to Shopify's own account pages.
- Homepage banners and lookbook content are edited in the code files listed in the README.

This path has been tested with sample Shopify responses, not with a live store.
