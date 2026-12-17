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

export type PhotoGroup = "cubano" | "sides" | "kitchen";

export type Photo = {
  src: string;
  width: number;
  height: number;
  /** Caption title: the dish name where there is one */
  name: string;
  /** Short line under the name */
  note: string;
  /** Menu price in rupees, for dishes */
  price?: number;
  group: PhotoGroup;
};

export const galleryGroups: { id: PhotoGroup | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cubano", label: "Cubanos" },
  { id: "sides", label: "Sides" },
  { id: "kitchen", label: "Kitchen" },
];

// Photos from the House of Sabor kitchen, in gallery order
export const gallery: Photo[] = [
  { src: "/photos/gallery-start.jpg", width: 607, height: 910, name: "Lamb loaded fries + a Cubano to go", note: "Packed in the Sabor box", group: "kitchen" },
  { src: "/photos/dish-slow-burn.jpg", width: 607, height: 910, name: "The Slow Burn", price: 349, note: "Slow-braised lamb, pickled cucumber", group: "cubano" },
  { src: "/photos/dish-chick-fix.jpg", width: 607, height: 910, name: "The Chick Fix", price: 279, note: "Spiced chicken, pepperoni, coriander pesto", group: "cubano" },
  { src: "/photos/wings.jpg", width: 958, height: 639, name: "Wings", price: 239, note: "Glazed and sesame-topped", group: "sides" },
  { src: "/photos/dish-shroom-affair.jpg", width: 607, height: 910, name: "The Shroom Affair", price: 249, note: "Wild mushrooms, caramelised onions", group: "cubano" },
  { src: "/photos/lamb-loaded-fries-plate.jpg", width: 607, height: 910, name: "Lamb Loaded Fries", price: 289, note: "Our bestseller", group: "sides" },
  { src: "/photos/sandwiches-on-the-press.jpg", width: 607, height: 910, name: "On the press", note: "Four Cubanos getting crisp", group: "kitchen" },
  { src: "/photos/dish-pesto-twist.jpg", width: 607, height: 910, name: "The Pesto Twist", price: 249, note: "Paneer, coriander pesto, tomato", group: "cubano" },
  { src: "/photos/paneer-loaded-fries.jpg", width: 607, height: 910, name: "Paneer Loaded Fries", price: 219, note: "Spiced paneer, cheese sauce", group: "sides" },
  { src: "/photos/paneer-poppers.jpg", width: 607, height: 910, name: "Paneer Poppers", price: 249, note: "Molten cheese centre", group: "sides" },
  { src: "/photos/kitchen-counter.jpg", width: 1200, height: 800, name: "The open kitchen", note: "Everything made to order", group: "kitchen" },
  { src: "/photos/chick-fix-closeup.jpg", width: 799, height: 1200, name: "The Chick Fix", price: 279, note: "Up close, fresh off the press", group: "cubano" },
  { src: "/photos/lamb-on-the-grill.jpg", width: 799, height: 1200, name: "Lamb on the grill", note: "Before it goes into the Slow Burn", group: "kitchen" },
  { src: "/photos/slow-burn-build.jpg", width: 799, height: 1200, name: "The Slow Burn", price: 349, note: "Lamb going in with pickled cucumber", group: "cubano" },
  { src: "/photos/good-food-good-mood.jpg", width: 799, height: 1200, name: "Good food, good mood", note: "On our wall", group: "kitchen" },
  { src: "/photos/slow-burn-in-hand.jpg", width: 799, height: 1200, name: "The Slow Burn", price: 349, note: "Ready to eat", group: "cubano" },
];
