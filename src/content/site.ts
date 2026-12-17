import type { DoodleName } from "@/components/doodle-data";

// All editable site content lives here.
// Items marked TODO are placeholders until House of Sabor confirms the real details.

export const site = {
  name: "House of Sabor",
  nameKannada: "ಹೌಸ್ ಆಫ್ ಸಬೋರ್",
  tagline: "Crafted with flavour",
  taglineKannada: "ಕ್ರಾಫ್ಟೆಡ್ ವಿದ್ ಫ್ಲೇವರ್",
  motto: ["A little chaos.", "A lot of flavour."],

  contact: {
    phone: "+91 82177 62185",
    phoneHref: "tel:+918217762185",
    whatsappHref: "https://wa.me/918217762185",
    email: "houseofsabor@gmail.com",
    instagram: "@houseofsabor.in",
    instagramHref: "https://www.instagram.com/houseofsabor.in/",
  },

  location: {
    lines: ["Amruthahalli Main Rd, Hoodi Layout", "Jakkuru Layout, Jakkuru", "Bengaluru, Karnataka 560092"],
    hours: [
      { days: "Tuesday – Sunday", time: "2 pm – 10 pm" },
      { days: "Monday", time: "Closed" },
    ],
    priceRange: "₹200–600",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=House+of+Sabor%2C+Amruthahalli+Main+Rd%2C+Jakkuru%2C+Bengaluru+560092",
  },

  // TODO: add real Swiggy / Zomato links
  ordering: {
    primary: { label: "Order on Swiggy", href: "#order" },
    secondary: { label: "Order on Zomato", href: "#order" },
  },
};

export type Tone = "red" | "ink" | "paper";

export type Cubano = {
  name: string;
  line: string;
  price: number;
  veg: boolean;
  badge?: string;
  doodle: DoodleName;
  tone: Tone;
  /** Square photo shown on the card in place of the doodle */
  photo?: { src: string; alt: string };
};

// Cuban sandwiches, from the House of Sabor menu
export const signature: Cubano[] = [
  {
    name: "The Slow Burn",
    line: "Slow-braised lamb, smoky roasted bell pepper sauce, house-pickled cucumber and chilli, crispy onions and a rich mustard sauce.",
    price: 349,
    veg: false,
    badge: "Chef's favourite",
    doodle: "sandwich",
    tone: "red",
    photo: { src: "/photos/card-slow-burn.jpg", alt: "The Slow Burn: slow-braised lamb and pickled cucumber in a pressed roll" },
  },
  {
    name: "The Chick Fix",
    line: "Spice-marinated chicken thighs, savoury chicken pepperoni, crisp lettuce, creamy tartare and coriander pesto, pressed to perfection.",
    price: 279,
    veg: false,
    doodle: "chilli",
    tone: "ink",
    photo: { src: "/photos/card-chick-fix.jpg", alt: "The Chick Fix: spiced chicken, pepperoni, lettuce and coriander pesto in a pressed roll" },
  },
  {
    name: "The Shroom Affair",
    line: "Wild mushroom medley, caramelised onions, creamy tartare, coriander pesto and crisp lettuce in a classic Cuban press.",
    price: 249,
    veg: true,
    doodle: "onion",
    tone: "paper",
    photo: { src: "/photos/card-shroom-affair.jpg", alt: "The Shroom Affair: wild mushrooms, caramelised onions and pickled chilli in a pressed roll" },
  },
  {
    name: "The Pesto Twist",
    line: "Marinated paneer, creamy tartare, coriander pesto and crisp lettuce, pressed in our signature Cuban style.",
    price: 249,
    veg: true,
    doodle: "coriander",
    tone: "red",
    photo: { src: "/photos/card-pesto-twist.jpg", alt: "The Pesto Twist: paneer, coriander pesto, tomato and lettuce in a pressed roll" },
  },
];

export const mealDeal = {
  title: "Make it a meal",
  line: "Add salted fries and a soft drink to any Cubano.",
  price: 169,
};

export type MenuLine = {
  name: string;
  line: string;
  price: number;
  veg?: boolean;
  badge?: string;
  spicy?: boolean;
};

export type MenuGroup = { title: string; items: MenuLine[] };

export const fullMenu: MenuGroup[] = [
  {
    title: "Wings",
    items: [
      { name: "Honey Glazed Wings", line: "Crispy, juicy wings in a sticky honey glaze with a hint of spice.", price: 239, veg: false },
      { name: "The Hot Wings", line: "Crispy wings coated in our bold, fiery hot sauce.", price: 239, veg: false, spicy: true },
    ],
  },
  {
    title: "Loaded fries",
    items: [
      { name: "Paneer Loaded Fries", line: "Spiced paneer, creamy cheese sauce and fresh herbs.", price: 219, veg: true },
      { name: "Chicken Loaded Fries", line: "Spiced chicken, creamy cheese sauce and fresh herbs.", price: 249, veg: false },
      { name: "Lamb Loaded Fries", line: "Tender slow-braised lamb, cheese sauce and fresh herbs.", price: 289, veg: false, badge: "Bestseller" },
    ],
  },
  {
    title: "Fries & sides",
    items: [
      { name: "Salted Fries", line: "Classic, crisp and perfectly seasoned.", price: 149, veg: true },
      { name: "Peri Peri Fries", line: "Tossed in our house spice mix for an extra punch.", price: 189, veg: true, spicy: true },
      { name: "Paneer Poppers", line: "Golden, crispy paneer balls with a molten cheese centre.", price: 249, veg: true },
    ],
  },
  {
    title: "Drinks",
    items: [
      { name: "Summer in a Glass", line: "Zesty lemonade with fresh mint and a hint of citrus.", price: 129 },
      { name: "The Melon Crush", line: "A cool, refreshing watermelon cooler.", price: 129 },
      { name: "Classic Fizz", line: "Coca-Cola, Coke Zero or Sprite.", price: 79 },
    ],
  },
];

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Layout hint for the gallery grid */
  size?: "big" | "tall" | "wide";
};

// Photos from the House of Sabor kitchen, in gallery order
export const gallery: Photo[] = [
  { src: "/photos/gallery-start.jpg", alt: "A wrapped House of Sabor sandwich in front of a box of lamb loaded fries and two cut Cubanos", width: 607, height: 910, size: "big" },
  { src: "/photos/kitchen-counter.jpg", alt: "The House of Sabor open kitchen with a chef at the counter", width: 1200, height: 800, size: "wide" },
  { src: "/photos/wings.jpg", alt: "Honey glazed wings with sesame seeds on Sabor printed paper", width: 958, height: 639, size: "wide" },
  { src: "/photos/sandwiches-on-the-press.jpg", alt: "Four Cuban sandwiches lined up on the hot press", width: 607, height: 910, size: "tall" },
  { src: "/photos/lamb-loaded-fries-plate.jpg", alt: "Lamb loaded fries with cheese sauce and fresh herbs", width: 607, height: 910, size: "tall" },
  { src: "/photos/chick-fix-closeup.jpg", alt: "The Chick Fix cut open: pressed bread, chicken, pepperoni and coriander pesto", width: 799, height: 1200 },
  { src: "/photos/paneer-loaded-fries.jpg", alt: "Paneer loaded fries with cheese sauce and pickled jalapeños", width: 607, height: 910 },
  { src: "/photos/paneer-poppers.jpg", alt: "Golden paneer poppers with orange dipping sauce", width: 607, height: 910 },
  { src: "/photos/lamb-on-the-grill.jpg", alt: "Lamb searing on the grill", width: 799, height: 1200, size: "tall" },
  { src: "/photos/good-food-good-mood.jpg", alt: "A framed poster on the wall reading Good food, good mood", width: 799, height: 1200 },
  { src: "/photos/chick-fix-halves.jpg", alt: "Two halves of The Chick Fix on a white plate", width: 1200, height: 720, size: "wide" },
  { src: "/photos/slow-burn-build.jpg", alt: "Building The Slow Burn: lamb topped with pickled cucumber", width: 799, height: 1200 },
  { src: "/photos/slow-burn-in-hand.jpg", alt: "A gloved hand holding The Slow Burn over the board", width: 799, height: 1200 },
  { src: "/photos/sandwich-art.jpg", alt: "A framed sketch of a pressed sandwich on the shop wall", width: 753, height: 1200 },
  { src: "/photos/slow-burn-board.jpg", alt: "The Slow Burn on a wooden board, stuffed with lamb", width: 799, height: 1200 },
];
