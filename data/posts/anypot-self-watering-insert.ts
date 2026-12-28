import type { FieldNotesPost } from "../posts";

// `ref` and `utm_*` let Anypot's analytics tell these visits apart from the banner's
// and from other articles'.
const ANYPOT_TRACKING =
  "?ref=rareplantatlas&utm_source=rareplantatlas&utm_medium=article&utm_campaign=anypot-self-watering-insert";

export const anypotSelfWateringInsert: FieldNotesPost = {
  slug: "anypot-self-watering-insert",
  category: "Announcement",
  title: "A 3D-Printed Self-Watering Insert for Pots That Fit Your Home",
  subtitle:
    "I travel a lot, and my plants all grow in LECA or Pon. So I designed a 3D-printed insert that turns a decorative pot into a self-watering one.",
  hero: {
    src: "/posts/anypot-self-watering-insert/planted-anthurium.jpg",
    alt: "Anthurium forgetii with dark velvety leaves in a glossy brown ribbed pot, with a small green sprout-shaped water meter showing behind the leaves",
    caption:
      "My Anthurium forgetii in an IKEA pot, with the insert inside. The green sprout is the water meter.",
    layout: "portrait",
    width: 1200,
    height: 1600,
  },
  author: {
    name: "Brian Li",
    role: "Rare Plant Collector",
    initials: "BL",
  },
  publishedDisplay: "December 27, 2026",
  publishedISO: "2026-12-27",
  readingMinutes: 3,
  tags: [
    "Announcement",
    "Anypot",
    "Self-Watering",
    "LECA",
    "Lechuza Pon",
    "3D Printing",
  ],
  plantsMentioned: [],
  mentions: [
    {
      name: "anypot",
      url: "https://www.anypot.studio",
      description:
        "A 3D-printed liner with a built-in water meter that turns a pot you already own into a self-watering pot.",
    },
  ],
  body: [
    {
      type: "note",
      text: "I designed anypot to fix the issues I experienced with Lechuza and Dexceder pots. The files are free to download and print.",
      cta: {
        label: "See how it works →",
        href: `https://www.anypot.studio/${ANYPOT_TRACKING}`,
      },
    },
    {
      type: "paragraph",
      drop: true,
      text: "My buy-anything-rare phase is over. These days I'm spending less time hunting for the next plant and more time finding beautiful pots for the ones I kept. The trouble is that I also travel a lot, so everything I own grows in self-watering LECA or Pon. That makes it much easier for my roommates to look after my plants, but it also rules out most of the pots I actually want in my home.",
    },
    {
      type: "paragraph",
      text: "I recently got a 3D printer, so I tried to fix that. The result is anypot, a self-watering inner pot with a water meter that fits the pots you already own.",
    },
    { type: "heading", text: "What was wrong with the pots I had" },
    {
      type: "paragraph",
      text: "Self-watering pots work, and the plant files on this site recommend several of them. But they're expensive, they only come in so many styles, and their water meters can stick. The float clings to its tube, the pot runs dry, and the meter still says it's full. That's an unpleasant thing to discover on a plant you spent months tracking down.",
    },
    {
      type: "paragraph",
      text: "The usual workaround is a nursery pot inside a nicer one. But there's no meter, the slits let Pon wash out and roots grow through, and the lip often catches on the rim of the outer pot. Then the nursery pot hangs above the bottom, and once the water drops below it, nothing is being watered at all.",
    },
    {
      type: "figure",
      layout: "portrait",
      src: "/posts/anypot-self-watering-insert/nursery-pot-on-rim.jpg",
      alt: "A plant growing in LECA in a clear nursery pot, whose wide lip rests on top of a dark blue ribbed pot",
      caption:
        "A clear nursery pot hanging from the rim of the outer pot instead of sitting on the bottom.",
    },
    { type: "heading", text: "How BUD works" },
    {
      type: "paragraph",
      text: "BUD is the first anypot. It's a liner that drops inside your outer pot. Your plant and its LECA or Pon go in the liner, and the outer pot holds the water.",
    },
    {
      type: "paragraph",
      text: "The meter is the part I most wanted to fix. I call mine a Floatling: a little sprout on a stick, riding on a round ball. When there's water, it stands tall. When it ducks down into its cup, it's time to water. Best of all, it's designed not to get stuck.",
    },
    {
      type: "figure",
      layout: "portrait",
      src: "/posts/anypot-self-watering-insert/floatling-with-water.jpg",
      alt: "Looking down into a white liner with water at the bottom and a green sprout-shaped meter standing in its tube",
      caption:
        "An empty liner with water in it. The Floatling rises and falls in its own tube, away from the roots.",
    },
    { type: "heading", text: "Who it's for" },
    {
      type: "paragraph",
      text: "I made BUD for the way I grow. It's a good match if:",
    },
    {
      type: "list",
      items: [
        "You have decorative pots you love. BUD is made for the 4¾-inch IKEA HASSELBUKETT, and sized for pots that hold water and are 4.6 to 5.8 inches wide inside.",
        "You grow in LECA or Pon, or you've been wanting to try.",
        "You travel, or someone else looks after your plants. They can see at a glance when it's time to water.",
        "You have a 3D printer, or know someone who does. It takes about four hours and a few dollars of PLA, with no supports or glue.",
      ],
    },
    {
      type: "figure",
      layout: "portrait",
      src: "/posts/anypot-self-watering-insert/printed-parts.jpg",
      alt: "A white 3D-printed liner on a print bed, with a green ball and a green sprout-topped stick in front of it",
      caption:
        "All three printed parts: the liner, the ball and the stick. The stick clicks into the ball.",
    },
    { type: "heading", text: "Try it on one plant" },
    {
      type: "paragraph",
      text: "If you have a printer and a small plant that's already happy in LECA or Pon, print one and tell me how it goes. If you don't have a printer, you can join the waitlist on the anypot site and let me know whether you'd want one ready-made. More sizes are coming.",
    },
    {
      type: "paragraph",
      text: "We put so much care into choosing our plants. They should get to live in pots we love just as much.",
    },
    {
      type: "note",
      text: "Find out whether BUD fits your pot, or keep the self-watering pots you have and learn how to free a stuck meter.",
      cta: {
        label: "Visit anypot.studio →",
        href: `https://www.anypot.studio/${ANYPOT_TRACKING}`,
      },
      secondaryCta: {
        label: "Fix a stuck meter →",
        href: `https://www.anypot.studio/stuck-water-meter/${ANYPOT_TRACKING}`,
      },
    },
  ],
};
