/* ==========================================================================
   ROYAL ICE CREAMS — Creamery Catalog, Reels, Craft & Parlour Data
   ========================================================================== */

const ROYAL_FLAVORS = [
  {
    id: "belgian-espresso-swirl",
    name: "Belgian Espresso Swirl",
    category: "roast",
    categoryLabel: "Roast & Cacao",
    batch: "BATCH #048",
    price: 210,
    short: "Single-estate Chikmagalur ristretto steeped 24 hours with 70% dark couverture ribbons.",
    desc: "We steep coarsely cracked Chikmagalur Peaberry beans cold inside Nilgiri sweet cream for a full day, then marble in warm Belgian dark chocolate ganache right as the batch exits at -14°C.",
    notes: ["Double Ristretto", "70% Couverture", "Roasted Hazelnut", "Velvet Finish"],
    butterfat: "14.5%",
    diet: "Eggless · Dairy",
    allergen: "Milk, Hazelnut",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "madagascar-sky-vanilla",
    name: "Madagascar Vanilla Bean",
    category: "signature",
    categoryLabel: "Signature Dairy",
    batch: "BATCH #049",
    price: 180,
    short: "Hand-scraped Bourbon vanilla caviar folded into unblended pasture cream.",
    desc: "Our 1986 flagship recipe. Each 20-liter vat receives twelve whole split Madagascar vanilla pods steeped slowly overnight so thousands of natural specks suspend in every scoop.",
    notes: ["Bourbon Pod", "Sweet Cream", "Warm Custard", "Clean Melt"],
    butterfat: "14.2%",
    diet: "Eggless · Dairy",
    allergen: "Milk",
    img: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "sicilian-pistachio-praline",
    name: "Roasted Pistachio Praline",
    category: "signature",
    categoryLabel: "Signature Dairy",
    batch: "BATCH #051",
    price: 230,
    short: "Stone-ground green pistachio paste with caramelized sea-salt brittle shards.",
    desc: "Zero artificial green coloring. We slow-roast whole raw pistachios at 140°C, stone-mill them into warm butter, and fold in hand-cracked salted sugar praline.",
    notes: ["Stone-Milled Nut", "Sea Salt", "Caramel Crunch", "Earthy Sweet"],
    butterfat: "15.0%",
    diet: "Eggless · Dairy",
    allergen: "Milk, Tree Nuts",
    img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "ratnagiri-alphonso-sorbet",
    name: "Ratnagiri Alphonso Sorbet",
    category: "sorbet",
    categoryLabel: "Sorbet & Fruit",
    batch: "BATCH #052",
    price: 195,
    short: "68% tree-ripened Alphonso mango pulp brightened with fresh Gondhoraj lime.",
    desc: "Pure dairy-free silk. We churn peak-harvest Ratnagiri mangoes with a whisper of organic cane syrup and citrus zest for an intensely bright, clean tropical finish.",
    notes: ["Alphonso Pulp", "Lime Zest", "Zero Dairy", "Silky Sorbet"],
    butterfat: "0.0%",
    diet: "100% Vegan",
    allergen: "None",
    img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "madras-filter-kaapi",
    name: "Madras Filter Kaapi",
    category: "limited",
    categoryLabel: "Limited Batch",
    batch: "LTD #012",
    price: 215,
    short: "Brass-drip decoction with roasted chicory and jaggery-kissed froth cream.",
    desc: "A tribute to our Chennai roots. Brewed fresh every morning in traditional brass percolators using an 80:20 Kumbakonam roast, folded with caramelized palm jaggery.",
    notes: ["Brass Decoction", "Chicory Bloom", "Palm Jaggery", "Silky Crema"],
    butterfat: "14.0%",
    diet: "Eggless · Dairy",
    allergen: "Milk",
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "sea-salt-caramel-biscuit",
    name: "Burnt Caramel & Speculoos",
    category: "signature",
    categoryLabel: "Signature Dairy",
    batch: "BATCH #053",
    price: 205,
    short: "Copper-kettle amber caramel balanced by Tuticorin sea salt and spiced cookie butter.",
    desc: "We take organic cane sugar right to the edge of smoky amber in copper pans, quench it with warm cream, and layer crisp cinnamon speculoos crumb throughout.",
    notes: ["Copper Caramel", "Flaky Sea Salt", "Cinnamon Biscuit", "Toasted Butter"],
    butterfat: "14.4%",
    diet: "Eggless · Dairy",
    allergen: "Milk, Wheat",
    img: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "wild-berry-mascarpone",
    name: "Mahabaleshwar Berry Swirl",
    category: "sorbet",
    categoryLabel: "Sorbet & Fruit",
    batch: "BATCH #054",
    price: 200,
    short: "House-churned mascarpone ribboned with crushed strawberry & mulberry compote.",
    desc: "Fresh Mahabaleshwar berries are macerated with cracked black pepper and reduced gently into a ruby jam before being swirled into cool whipped mascarpone cream.",
    notes: ["Ruby Compote", "Fresh Mascarpone", "Tart Berry", "Velvet Swirl"],
    butterfat: "13.2%",
    diet: "Eggless · Dairy",
    allergen: "Milk",
    img: "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "valrhona-dark-truffle",
    name: "70% Single-Origin Dark Cacao",
    category: "roast",
    categoryLabel: "Roast & Cacao",
    batch: "BATCH #055",
    price: 225,
    short: "Deep Idukki cacao nibs melted into dense French-style chocolate fudge gelato.",
    desc: "Unapologetically dark and bitter-sweet. Crafted from roasted Idukki cacao liquor and Dutch-process cocoa with a slow, truffle-like melt.",
    notes: ["Idukki Cacao", "Dark Fudge", "Low Sugar", "Roasted Nib"],
    butterfat: "13.8%",
    diet: "Eggless · Dairy",
    allergen: "Milk, Soy",
    img: "https://images.unsplash.com/photo-1516559828984-fb3b99548b21?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "tender-coconut-malai",
    name: "Pollachi Tender Coconut",
    category: "signature",
    categoryLabel: "Signature Dairy",
    batch: "BATCH #056",
    price: 190,
    short: "Hand-scooped Pollachi elaneer ribbons folded into chilled coconut milk cream.",
    desc: "Light, cooling, and fragrant. Every pint packs generous slivers of soft Pollachi tender coconut flesh harvested within 48 hours of churning.",
    notes: ["Elaneer Flesh", "Coconut Milk", "Light & Airy", "Subtle Sweet"],
    butterfat: "12.5%",
    diet: "Eggless · Dairy",
    allergen: "Milk, Coconut",
    img: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "yuzu-mint-cooler",
    name: "Blue Pea & Mint Citrus Sorbet",
    category: "limited",
    categoryLabel: "Limited Batch",
    batch: "LTD #014",
    price: 195,
    short: "Butterfly pea flower infusion with crushed garden mint and Meyer lemon.",
    desc: "Inspired by clear coastal skies. Naturally tinted with steeped butterfly pea blossoms and sharpened with cold-pressed lemon juice and crisp mint leaves.",
    notes: ["Butterfly Pea", "Garden Mint", "Citrus Zest", "Zero Dairy"],
    butterfat: "0.0%",
    diet: "100% Vegan",
    allergen: "None",
    img: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "toasted-almond-brownie",
    name: "Roasted Almond & Espresso Fudge",
    category: "roast",
    categoryLabel: "Roast & Cacao",
    batch: "BATCH #058",
    price: 220,
    short: "Honey-toasted California almonds with chewy dark espresso brownie chunks.",
    desc: "Crunchy, fudgy, and deeply aromatic. We bake our own espresso brownies daily, chill them to -10°C, and fold bite-sized squares directly into roasted almond cream.",
    notes: ["Toasted Almond", "Chewy Brownie", "Espresso Glaze", "Rich Crunch"],
    butterfat: "14.6%",
    diet: "Eggless · Dairy",
    allergen: "Milk, Nuts, Wheat",
    img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "saffron-cardamom-kulfi",
    name: "Kashmiri Kesar & Cardamom",
    category: "limited",
    categoryLabel: "Limited Batch",
    batch: "LTD #015",
    price: 235,
    short: "Pampore saffron threads and freshly pounded green cardamom in slow-reduced milk.",
    desc: "Our heritage celebration scoop. Milk is reduced slowly for four hours before infusing warm Pampore saffron strands and hand-mortared Idukki cardamom.",
    notes: ["Pampore Saffron", "Green Cardamom", "Reduced Rabri", "Royal Heritage"],
    butterfat: "15.2%",
    diet: "Eggless · Dairy",
    allergen: "Milk, Nuts",
    img: "https://images.unsplash.com/photo-1629385701021-fcd568a743e8?auto=format&fit=crop&w=800&q=85"
  }
];

const ROYAL_REELS = [
  {
    id: "reel-espresso",
    title: "Belgian Espresso Pour",
    duration: "0:18",
    location: "Churn Room · Nungambakkam",
    caption: "Warm 70% dark couverture ribboning into freshly pulled -14°C Chikmagalur espresso cream.",
    flavorId: "belgian-espresso-swirl",
    video: "https://assets.mixkit.co/videos/preview/mixkit-serving-ice-cream-balls-in-a-glass-bowl-43597-large.mp4",
    poster: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=640&q=80"
  },
  {
    id: "reel-cone",
    title: "Cardamom Cone Press",
    duration: "0:14",
    location: "Waffle Iron · Anna Nagar",
    caption: "Every cone is pressed to order on cast-iron griddles and rolled warm around maple forms.",
    flavorId: "madagascar-sky-vanilla",
    video: "https://assets.mixkit.co/videos/preview/mixkit-ice-cream-melting-on-a-cone-close-up-43600-large.mp4",
    poster: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=640&q=80"
  },
  {
    id: "reel-pistachio",
    title: "Pistachio Stone Mill",
    duration: "0:21",
    location: "Roastery · Chennai Lab",
    caption: "Slow-roasted Sicilian pistachios ground for 90 minutes into satin nut butter before churning.",
    flavorId: "sicilian-pistachio-praline",
    video: "https://assets.mixkit.co/videos/preview/mixkit-woman-eating-ice-cream-on-a-sunny-day-43606-large.mp4",
    poster: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=640&q=80"
  },
  {
    id: "reel-sorbet",
    title: "Alphonso Cold Ribbon",
    duration: "0:16",
    location: "Fruit Prep · Batch #052",
    caption: "Peak-season Ratnagiri mangoes churned dairy-free with fresh lime zest into luminous silk.",
    flavorId: "ratnagiri-alphonso-sorbet",
    video: "https://assets.mixkit.co/videos/preview/mixkit-scooping-ice-cream-out-of-a-tub-43596-large.mp4",
    poster: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=640&q=80"
  }
];

const CRAFT_STAGES = [
  {
    badge: "4°C PASTEURIZED",
    title: "Single-Origin Nilgiri Cream",
    desc: "Collected every dawn from pasture-fed herds in the Nilgiri foothills, delivered chilled within six hours, and gently vat-pasteurized to preserve natural sweet grass aromatics.",
    img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=900&q=85",
    metrics: [
      { label: "FAT RATIO", value: "14.2%" },
      { label: "OVERRUN", value: "22% MAX" },
      { label: "STABILIZERS", value: "0.0%" }
    ]
  },
  {
    badge: "72-HR COLD STEEP",
    title: "Patient Cold Infusion",
    desc: "We never boil delicate vanilla pods, roasted coffee beans, or Pampore saffron. Cold steeping for up to 72 hours extracts deep, round flavor without scorching sugars.",
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85",
    metrics: [
      { label: "STEEP WINDOW", value: "72 HRS" },
      { label: "VAT SIZE", value: "20 LTRS" },
      { label: "ARTIFICIAL ESSENCE", value: "ZERO" }
    ]
  },
  {
    badge: "COPPER KETTLE",
    title: "Hand-Torched Sugar & Nuts",
    desc: "Every praline shard, brownie cube, and berry compote is made inside our own kitchen. Nuts are roasted in small trays and folded in just before blast-chilling to lock in crunch.",
    img: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=900&q=85",
    metrics: [
      { label: "ROAST TEMP", value: "140°C" },
      { label: "SERVE TEMP", value: "-14°C" },
      { label: "SHELF LIFE", value: "7 DAYS" }
    ]
  }
];

const CHENNAI_PARLOURS = [
  {
    area: "FLAGSHIP · EST. 1986",
    name: "Nungambakkam High Road",
    address: "No. 42, Khader Nawaz Khan Rd, Nungambakkam, Chennai 600006",
    hours: "11:00 AM – 11:30 PM",
    feature: "Open Churn Viewing Glass"
  },
  {
    area: "WEST CHENNAI",
    name: "Anna Nagar 2nd Avenue",
    address: "AC-18, 2nd Avenue, Near Roundtana, Anna Nagar, Chennai 600040",
    hours: "12:00 PM – 11:30 PM",
    feature: "Live Affogato Bar"
  },
  {
    area: "COASTAL COUNTER",
    name: "Besant Nagar Beach Rd",
    address: "No. 9, 6th Avenue, Elliot's Beach Promenade, Chennai 600090",
    hours: "1:00 PM – 12:00 AM",
    feature: "Midnight Waffle Cones"
  }
];
