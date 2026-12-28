# Add a plant to the price index

Use this workflow when someone asks to add a plant. A name alone is enough
to create a **price guide**, including the artwork. Create a full guide only when
Brian has grown the plant and has new original photos and firsthand observations
to share. The [full profile guide](../plants/README.md) covers that separate task.

Run commands from the repository root. Replace `<slug>` with the new listing slug.

## 1. Identify the plant and register a price listing

1. Search [the listing registry](../listings.ts), existing profiles and seller
   titles in `data/prices/snapshots/` for the name and spelling variants.
   Check nursery sources online if the trade name is ambiguous. Reuse an existing
   entry if it already covers this selection.
2. For a variegated selection, include **Variegated** in the displayed name
   and **variegated** in the slug, even when the color has a trade name.
   Use the order `Genus Species Variegated Color` and
   `genus-species-variegated-color`. Check the card, page heading and browser
   title. Use a stable lowercase, hyphenated slug throughout.
3. Copy the structure of [a standalone listing](hoya-grey-fairy.ts) into
   `data/listings/<slug>.ts`. Export a `PlantListing` with matching identity
   ID and slug, `fullProfileStatus: "none"`, factual SEO metadata and one
   pricing FAQ. Replace all copied values. Omit the decorative tagline,
   care advice and claims of personal growing experience.
4. Import it in [data/listings.ts](../listings.ts), add it to `rawListings`
   and map its slug in `listingSourceFiles`. Preserve the existing editorial
   order unless a placement was requested. Leave `data/plants.ts` alone.
   Update [public/llms.txt](../../public/llms.txt) and remove the completed
   candidate from the [root README](../../README.md).

## 2. Check detection across the catalog

The [matcher](../../scripts/match-listings.ts) reads listing identities.
Use `matchPhrases` for distinctive required terms, including the specific
selection name when a color alone is ambiguous. These terms apply to aliases
too. Use `mustExcludePhrases` for competing forms and crosses. Check the base
listing’s rules so it cannot absorb the new variety.

The public name can include “Variegated” even when a nursery omits that word.
Use verified aliases for those titles. Keep generic color descriptions out of
a named selection’s history unless the seller identifies that selection.
Add positive and negative cases to [the matching tests](../../scripts/match-listings.test.ts).

```sh
pnpm prices:review <slug>
```

This read-only command runs the same matcher and coverage checks as backfill.
It shows every eligible date, including dates with zero matches, plus each
offer’s seller, title, URL, stage, stock and asking price. Check nearby names
in the raw snapshots for missed matches. Correct the rules and repeat as needed.

## 3. Backfill all available dates

```sh
pnpm prices:backfill --slug <slug>
```

- Omit date limits to scan every saved snapshot. Keep the slug filter so
  unrelated price histories stay untouched. Reuse the existing catalog first.
- Snapshots are local and gitignored. If absent, look for the saved catalog
  in the working checkout. Preserve any committed history. Report missing
  dates and never invent prices or copy today’s price into earlier dates.
- The script skips dates missing more than half the expected sellers. A date
  with no matches contributes no new entries. **Matching dates are replaced.**
  If review flags saved offers that would disappear, reconcile those records
  before writing. Preserve verified manual entries.
- Check `data/prices/history/<slug>.json` and the automatically rebuilt
  `data/prices/aggregate.json`. Verify dates, sellers, stage and availability.
  Set the listing’s USD `priceRange` and `lastObserved` from the reviewed data.
  Use the aggregate’s current range when available. Label historical or
  sold-out prices explicitly. If there is no credible price, report that gap
  instead of publishing a placeholder amount.

## 4. Create the artwork

Use a supplied photo first. Otherwise automatically search online for a clear
photo of the exact selection from an identifiable grower or nursery. Inspect
the foliage and verify the selection against the seller's title. Try another
source if the photo is unavailable, ambiguous or restricted. Proceed directly
to imagegen without asking Brian to supply a photo or approve the reference.

Record the source page, image URL, creator and known reuse terms in
`references/plants/<slug>/README.md` for web references. Save the original
bytes and filename there for supplied photos or when redistribution is
permitted. If reuse terms are unclear, use a temporary botanical reference,
keep only the source notes in the repository and compose a fresh illustration
with a slightly different arrangement. Never publish the source photo.

Use the imagegen skill with the original as the subject reference. Compare
against the [Pink Venom](../../public/plants/alocasia-venom-pink/hero.jpg)
and [Grey Fairy](../../public/plants/hoya-grey-fairy/hero.jpg) illustrations.
If supplying a second image for style, identify it as style only. Replace the
bracketed text with details visible in the source photo.

> Reinterpret the reference as an elegant contemporary botanical gouache
> print for a rare plant atlas. Square composition. [Describe leaf count,
> silhouette, pose, veins, colors and exact distribution of variegation.]
> Keep the foliage faithfully recognizable, with the same markings and
> proportions. Make it visibly illustrated. Simplify the light into broad
> layered matte shapes with delicate drybrush edges, subtle colored pencil
> strokes and luminous muted highlights. Restrained midcentury natural
> history plate style, slightly stylized, tactile hand-painted surface.
> Isolate the foliage on a uniform midnight forest green (#101e19) lightly
> grainy paper ground. Center the entire subject at 85 percent of the canvas,
> allowing breathing space around the entire contour. Exclude hands, pot,
> room, other plants, lettering, logos, border, labels and props. No
> photographic lighting, bokeh or 3D effects.

Compare the result with the source for accuracy and with adjacent cards for
scale, background and brushwork. Regenerate if it invents markings or changes
the leaf shape. Export the illustration as a high-quality JPEG (quality 92)
to `public/plants/<slug>/hero.jpg`. Set `images.hero` to
`/plants/<slug>/hero.jpg`. Use the illustration on the site. If the reference
is pending, use the existing placeholder and flag the missing hero.

## 5. Write one pricing FAQ

Use one `Pricing` category with one item. Keep the answer to one or two sentences.

> **What’s a reasonable price to pay?**
>
> Aim for $[low]–$[high]. We saw that range at [seller A] and [seller B] in [month year].

Use recent, comparable in-stock offers for the same growth stage. Name only
sellers that support the recommendation. Mention the size or stage if it
changes the answer. Omit specimen IDs, individual plant stories, care tips,
forecasts and extra questions. These are asking prices. Repeated snapshots
of one listing do not establish multiple sales.

For a single offer, say “Use $[price] as a reference. [Seller] listed it at
that price in [month year].” Never imply agreement across sellers without
evidence. Update the FAQ when the supporting prices change. The page uses
the same FAQ data for its visible answer and structured markup.

## 6. Verify the result

```sh
node --import tsx --test scripts/*.test.ts
pnpm heroes:audit
pnpm build
```

Check the homepage card, `/prices`, `/prices/<slug>`, genus page and sitemap.
Confirm the guide has the right image, price, chart dates and one FAQ. Verify
the canonical URL and that there is no new full profile. Report the local
preview URL, matched dates, distinct sellers and any remaining gaps.
