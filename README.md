# Rare Plant Atlas

Rare Plant Atlas treats rare plants the way they deserve to be treated — as extraordinary living things with lineage, character, and depth.

We built this for collectors — people who already know their Philodendrons from their Anthuriums, who understand the difference between aurea and sectoral variegation, and who are evaluating whether a $200 cutting is worth buying. That person doesn't need a watering schedule. They need to understand how a plant actually grows, what variegation stability looks like over time, where the genetics came from, and what it's going to cost them to keep it alive long-term.

We built something cinematic. Each plant page is designed to give you a true feel for the plant: how it grows, what a healthy specimen looks like across leaf stages, how variegation expresses and stabilizes, how it propagates, and what it realistically costs to acquire and maintain. An experience that is detailed enough to be genuinely useful to anyone growing or considering a plant, and beautiful enough to do justice to the plants.

## Adding a plant

**Start with a price guide at `/prices/<slug>`.** Full profiles are for plants
Brian has grown and can document with new photos and firsthand observations.

Follow the [new price guide workflow](data/listings/README.md). It covers
naming variegated forms, reviewing all saved prices, backfilling history,
creating a matching illustration, and writing one buyer FAQ.
If Brian provides only a name, automatically find a nursery photo of the
exact selection and use imagegen to create the atlas illustration as
described in the workflow.

Once the listing is registered, run `pnpm prices:review <slug>` to see the
matching titles, prices, stock and sellers for each saved date without writing
files. After review, `pnpm prices:backfill --slug <slug>` imports the matching
history and rebuilds the price index.

## Updating prices

Run `pnpm prices:snapshot` from the project root. The configured stores use
Shopify's [Storefront API](https://shopify.dev/docs/api/storefront/2026-07)
and WooCommerce. No API key is needed for these stores.

1. Press Enter for today (UTC), or select a saved snapshot by date.
2. If a run was interrupted, choose `y` to fetch missing stores. If the snapshot
   is already complete, choose `n` to reuse it. Each completed store is saved
   locally under `data/prices/snapshots/`.
3. Choose `all` or a single plant. Review the listings and confirm each plant
   with `y`. Each confirmation replaces that date's entries for the plant.
   Enter `q` to stop. Earlier confirmations are kept.

The script rebuilds `data/prices/aggregate.json` after confirmed updates.
To preview a saved day's matches without writing history, run
`pnpm prices:backfill --from YYYY-MM-DD --to YYYY-MM-DD --dry-run`
with the same date in both places.

## SEO & GEO TODO

- [ ] Create a dedicated OG image (1200x630) with site name and plant imagery for social shares and AI link previews
- [x] Add BreadcrumbList JSON-LD schema for plant page hierarchy (Home > Plant Name)
- [ ] Add explicit AI bot rules to robots.txt (GPTBot, PerplexityBot, ClaudeBot)
- [x] Add FAQ tab with categorized Q&A and generate FAQ schema from plant-specific FAQ data
- [ ] Add author/expertise schema to signal content authority to AI engines
- [ ] Add explicit canonical URLs per page to prevent duplicate content from trailing slashes or query params
- [ ] Add `<time>` elements to provenance timeline dates for better temporal parsing by crawlers
- [ ] Audit all image alt text for descriptiveness and keyword relevance

## Content notes

### Cinematic panels are visual-first
The `panels` content should focus on how the plant looks and feels in person. Prioritize visual qualities like leaf texture, variegation pattern, color contrast, shape, and flower presence. These sections are intentionally image-heavy, so copy should support what viewers are seeing (for example: dramatic foliage, beautiful leaves, striking blooms) rather than broad care instructions.

## Future price guide candidates

- [ ] Philodendron melanochrysum Variegated — separate general listings from named orange forms.
- [ ] Philodendron ‘Florida Beauty’ — distinguish the cultivar from its many crosses.
- [ ] Monstera deliciosa Variegated Mint — document trade names and small versus large forms.
- [ ] Anthurium luxurians Variegated ‘Albo Marble’ — look for comparable offers.
- [ ] Alocasia ‘Dragon Scale’ Variegated Mint — compare mint, albo and aurea forms.
