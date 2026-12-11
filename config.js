/* ===== EDIT THIS FILE ONLY =====
   Everything on the site is built from the lists below. Add a line to a list and it appears on the site.
   (Stage 2 will move these lists into an online database with an admin dashboard.) */
const CONFIG = {
  name: "Palette",                             // brand name. Change to "Maru Palette" if you like
  artist: "Maru",                              // your artist name, shown as "by Maru"
  tagline: "Original art & hand-painted nails",
  statement: "Art should not be limited to a canvas.",
  copyright: "All artwork is original and copyright of Maru. Please do not copy, reproduce or sell without permission.",

  /* LOOK OF THE SITE: "sky" (cloud goddess), "charcoal" (dark and silver) or "mustard" (golden portrait) */
  theme: "sky",

  /* The picture in the arch at the top of the page (sky look). The hero also rotates through your artworks. */
  heroArt: "images/art-2.jpg",
  heroAlt: "Watercolour painting by Maru of a figure floating among clouds",

  /* ABOUT MARU: your artist statement. Edit the words between the quotes. */
  about: [
    "My artistic practice is driven by curiosity, self-expression and a desire to explore the many ways art can communicate human experiences. I work across different mediums, allowing each material, texture and process to influence the way an idea develops.",
    "I am particularly interested in themes of identity, femininity, emotional well-being, healing and human connection. Through my work, I explore how emotions, memories and everyday experiences can be translated into visual forms.",
    "I believe art should not be limited to a canvas or a particular medium. It can live on clothing, everyday objects, in public spaces and within communities. My approach is experimental and continuously evolving, with a desire to create work that connects with people, encourages expression and makes art more accessible."
  ],
  themes: ["Identity", "Femininity", "Healing", "Human connection"],

  /* YOUR ART. For each: title, note (medium, year; can be empty ""), image (a file in the images folder),
     ratio (placeholder shape only). Add as many as you like. */
  /* Each artwork is shown as its own piece in the exhibition. Only "title" and "image" are needed.
     Optional: note (medium), year, size ("40 x 50 cm"), story (a few words about the piece),
     original ("available", "sold" or "enquire"), prints (true or false),
     frame ("black", "gold", "oak" or "float"; leave out to rotate automatically). */
  works: [
    { title: "Amethyst Gaze", note: "Digital portrait",  year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-1.jpg", ratio: "325/445" },
    { title: "Cloud Goddess", note: "Watercolour study", year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-2.jpg", ratio: "384/323" },
    { title: "Halo & Hoops",  note: "Ink & pencil study", year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-3.jpg", ratio: "360/480" },
    { title: "Untitled IV",   note: "",                  year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-4.jpg", ratio: "359/452" },
    { title: "Untitled V", note: "Mixed-media mask", year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-5.jpg", ratio: "719/698" },
    { title: "Untitled VI", note: "Ink drawing", year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-6.jpg", ratio: "1536/1108" },
    { title: "Untitled VII", note: "Ballpoint pen drawing", year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-7.jpg", ratio: "1200/1065" },
    { title: "Untitled VIII", note: "Painting", year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-8.jpg", ratio: "556/718" },
    { title: "Emerald Swirl", note: "", year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-9.jpg", ratio: "1002/1515" },
    { title: "Untitled IX", note: "Drawing", year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-10.jpg", ratio: "1049/1599" },
    { title: "Connected Threads", note: "", year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-11.jpg", ratio: "1204/1600" },
    { title: "Untitled X", note: "Pencil on paper", year: "", size: "", story: "", original: "enquire", prints: true, image: "images/art-12.jpg", ratio: "1204/1600" }
  ],

  /* THE EXHIBITION (the Art page) */
  realLife: {
    title: "See it in real life",
    text: "Mock-ups of the art on real products. These show examples. Your own choice is confirmed with you before anything is made.",
    items: [
    { image: "images/mockups/real-1.jpg", product: "tote", art: 9, caption: "Tote bag in the garden", ratio: "933/1400" },
    { image: "images/mockups/real-2.jpg", product: "cushion", art: 1, caption: "Cushion on a sofa", ratio: "1400/933" },
    { image: "images/mockups/real-3.jpg", product: "cushion", art: null, caption: "Lumbar cushion in a living room", ratio: "1400/933" },
    { image: "images/mockups/real-4.jpg", product: "cushion", art: 0, caption: "Cushion on a bed", ratio: "933/1400" },
    { image: "images/mockups/real-5.jpg", product: "tee", art: null, caption: "T-shirt", ratio: "1400/933" },
    { image: "images/mockups/real-6.jpg", product: "print", art: 5, caption: "Framed print above a sofa", ratio: "1400/980" },
    { image: "images/mockups/real-7.jpg", product: "print", art: null, caption: "Framed print on a shelf wall", ratio: "1400/1400" },
    { image: "images/mockups/real-8.jpg", product: "print", art: 1, caption: "Framed print on a white wall", ratio: "1400/933" },
    { image: "images/mockups/real-9.jpg", product: "canvas", art: 0, caption: "Large print on an easel", ratio: "1400/1400" }
    ]
  },
  exhibition: {
    title: "Beyond the Canvas",
    subtitle: "An exhibition of original work",
    intro: "Walk through the work one wall at a time. Each piece is shown the way it would hang in a gallery, and each can travel beyond the canvas onto things you wear, hold and live with."
  },

  /* ===== THE STUDIO ===== */

  /* Product groups. A group only shows once it has at least one product below. */
  categories: [
    { id: "wearable", name: "Wearable art" },
    { id: "home",     name: "Home & interiors" },
    { id: "paper",    name: "Stationery & paper" },
    { id: "trinkets", name: "Trinkets & collectibles" },
    { id: "fine",     name: "Fine art" }
  ],

  /* Materials a product can be made from. id must match a product's "materials". */
  materials: [
    { id: "cotton",  name: "Cotton",  note: "Soft and breathable, with a fine, even weave that suits detailed artwork." },
    { id: "linen",   name: "Linen",   note: "A natural, slightly irregular weave with a relaxed, earthy handle." },
    { id: "canvas",  name: "Canvas",  note: "A sturdy, visibly woven cloth that gives artwork a painterly feel." },
    { id: "satin",   name: "Satin",   note: "Smooth and glossy with a soft sheen. Colours look rich and luminous." },
    { id: "paper",   name: "Paper",   note: "Fine-art paper with a gentle tooth. Final stock is confirmed with you." },
    { id: "ceramic", name: "Ceramic", note: "A smooth, glazed surface. Glossy finish shown." },
    { id: "denim",   name: "Denim",   note: "A sturdy twill with a visible diagonal weave and a lived-in feel." },
    { id: "wool",    name: "Wool blend", note: "A dense, soft pile with a warm, matte handle." }
  ],

  /* PRODUCTS. To add one, copy a line and change it.
       id        short unique name (no spaces)
       category  one of the category ids above
       kind      the illustrated product used until you add real footage:
                 shirt, hoodie, tote, mug, cushion, robe, print, canvas, card, bookmark
       materials which materials it can be made from (first is the default)
       sizes     sample sizes. EDIT these to match what you can actually offer.
       colourable  true = visitors can change the product colour
       personalise true = visitors can add a name / occasion / message
       media     "" = illustrated product, or a real photo / video, e.g. "images/mockups/tee.jpg" or ".mp4"
       ratio     shape of the footage, e.g. "4/5" portrait, "1/1" square, "16/9" wide
       print     where the artwork sits, as % of the picture: x, y (top-left) w, h (size) rotate (degrees)
                 blend: "multiply" lets white paper disappear on light products, "normal" shows the art as it is
       msg       where a personal message appears (x, y, w) for products that allow one
     No prices are shown yet. Add a "price" later when you have supplier costs. */
  products: [
    { id: "tee",      category: "wearable", name: "T-shirt",       kind: "shirt",    materials: ["cotton","linen"],            sizes: ["XS","S","M","L","XL"],       colourable: true,  personalise: false, media: "images/mockups/tee.jpg", tint: "images/mockups/tee-mask.png", ratio: "1824/2272", print: { x: 38.5, y: 43, w: 23, h: 24, rotate: 0, blend: "multiply", opacity: 0.92 } },
    { id: "hoodie",   category: "wearable", name: "Hoodie",        kind: "hoodie",   materials: ["cotton"],                    sizes: ["XS","S","M","L","XL"],       colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 34, y: 28, w: 32, h: 28, rotate: 0, blend: "multiply" } },
    { id: "robe",     category: "wearable", name: "Robe",          kind: "robe",     materials: ["satin","cotton"],            sizes: ["S/M","L/XL"],                colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 33, y: 31, w: 34, h: 30, rotate: 0, blend: "multiply" } },
    { id: "tote",     category: "wearable", name: "Tote bag",      kind: "tote",     materials: ["canvas","cotton"],           sizes: ["Standard","Large"],          colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 30, y: 38, w: 40, h: 38, rotate: 0, blend: "multiply" } },
    { id: "cushion",  category: "home",     name: "Cushion",       kind: "cushion",  materials: ["linen","cotton","canvas","satin"], sizes: ["40 x 40 cm","50 x 50 cm"], colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 31, y: 31, w: 38, h: 30, rotate: 0, blend: "multiply" } },
    { id: "mug",      category: "home",     name: "Mug",           kind: "mug",      materials: ["ceramic"],                   sizes: ["330 ml","450 ml"],           colourable: true,  personalise: false, curve: { x: 30, y: 31, w: 40, h: 47 }, media: "", ratio: "4/5", print: { x: 34, y: 40, w: 32, h: 38, rotate: 0, blend: "multiply" } },
    { id: "card",     category: "paper",    name: "Greeting card", kind: "card",     materials: ["paper"],                     sizes: ["A6","A5"],                   colourable: false, personalise: true,  media: "", ratio: "4/5", print: { x: 27, y: 17, w: 46, h: 44, rotate: 0, blend: "normal" }, msg: { x: 30, y: 64, w: 40 } },
    { id: "bookmark", category: "paper",    name: "Bookmark",      kind: "bookmark", materials: ["paper"],                     sizes: ["Standard"],                  colourable: false, personalise: true,  media: "", ratio: "4/5", print: { x: 38, y: 14, w: 24, h: 48, rotate: 0, blend: "normal" }, msg: { x: 36, y: 66, w: 28 } },
    { id: "print",    category: "fine",     name: "Fine-art print", kind: "print",   materials: ["paper"],                     sizes: ["A4","A3","A2"],              colourable: false, personalise: true,  media: "", ratio: "4/5", print: { x: 27, y: 22, w: 46, h: 57, rotate: 0, blend: "normal" }, msg: { x: 27, y: 80, w: 46 } },
    { id: "canvas",   category: "fine",     name: "Stretched canvas", kind: "canvas", materials: ["canvas"],                  sizes: ["30 x 40 cm","50 x 70 cm"],   colourable: false, personalise: false, media: "", ratio: "4/5", print: { x: 22, y: 16, w: 56, h: 66, rotate: 0, blend: "normal" } },

    /* --- more products --- */
    { id: "dress",    category: "wearable", name: "Jean dress",    kind: "dress",    materials: ["denim","cotton"],            sizes: ["S","M","L","XL"],            colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 36, y: 46, w: 28, h: 26, rotate: 0, blend: "multiply" } },
    { id: "backpack", category: "wearable", name: "Backpack",      kind: "backpack", materials: ["canvas","denim"],            sizes: ["Standard"],                  colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 34, y: 31, w: 32, h: 26, rotate: 0, blend: "multiply" } },
    { id: "headwrap", category: "wearable", name: "Headwrap",      kind: "headwrap", materials: ["satin","cotton"],            sizes: ["One size"],                  colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 25, y: 38, w: 50, h: 28, rotate: 0, blend: "multiply" } },
    { id: "laptop",   category: "wearable", name: "Laptop bag",    kind: "laptop",   materials: ["canvas","denim"],            sizes: ["13 inch","15 inch"],         colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 28, y: 40, w: 44, h: 30, rotate: 0, blend: "multiply" } },
    { id: "pillowcase", category: "home",   name: "Pillowcase",    kind: "pillowcase", materials: ["cotton","linen","satin"],  sizes: ["Standard","Large"],          colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 28, y: 36, w: 44, h: 28, rotate: 0, blend: "multiply" } },
    { id: "carpet",   category: "home",     name: "Carpet / mat",  kind: "carpet",   materials: ["wool","cotton"],             sizes: ["60 x 90 cm","120 x 180 cm"], colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 28, y: 27, w: 44, h: 46, rotate: 0, blend: "multiply" } },
    { id: "bottle",   category: "home",     name: "Bottle",        kind: "bottle",   materials: ["ceramic"],                   sizes: ["500 ml","750 ml"],           colourable: true,  personalise: false, curve: { x: 34.5, y: 28, w: 31, h: 60 }, media: "", ratio: "4/5", print: { x: 39, y: 44, w: 22, h: 32, rotate: 0, blend: "multiply" } },
    { id: "wallpaper", category: "home",    name: "Wallpaper mural", kind: "wallpaper", materials: ["paper"],                 sizes: ["Feature wall panel"],        colourable: true,  personalise: false, media: "", ratio: "4/5", print: { x: 14, y: 16, w: 72, h: 62, rotate: 0, blend: "normal" } },
    { id: "tiles",    category: "home",     name: "Bathroom tiles", kind: "tiles",   materials: ["ceramic"],                   sizes: ["Feature panel (4 x 4 tiles)"], colourable: false, personalise: false, media: "", ratio: "4/5", print: { x: 15, y: 20, w: 70, h: 60, rotate: 0, blend: "normal" } },
    { id: "diary",    category: "paper",    name: "Diary / book",  kind: "diary",    materials: ["paper"],                     sizes: ["A6","A5"],                   colourable: true,  personalise: true,  media: "", ratio: "4/5", print: { x: 36, y: 20, w: 40, h: 44, rotate: 0, blend: "normal" }, msg: { x: 35, y: 68, w: 42 } },
    { id: "calendar", category: "paper",    name: "Calendar",      kind: "calendar", materials: ["paper"],                     sizes: ["A4","A3"],                   colourable: false, personalise: false, media: "", ratio: "4/5", print: { x: 27, y: 16, w: 46, h: 40, rotate: 0, blend: "normal" } }
  ],

  /* Colour families for products and nails. Edit the colours or add your own family. */
  palettes: [
    { name: "Neutral", colours: ["#EFE9DF","#D8CFC2","#B9B1A6","#8C8A86","#4A4850","#25232A"] },
    { name: "Earth",   colours: ["#C9B79F","#A07348","#7B5405","#8A6A50","#5E6B4E","#B9876B"] },
    { name: "Pastel",  colours: ["#F3D5D8","#F4E3C8","#D8E6D3","#CFE3EA","#D9D3EA","#EBD6E8"] },
    { name: "Bright",  colours: ["#E2835A","#F2C14E","#3DA8A0","#2F6FB5","#C2406B","#7A4FC4"] },
    { name: "Mono",    colours: ["#FFFFFF","#D9D9D9","#9A9A9A","#5E5E5E","#2E2E2E","#000000"] }
  ],

  /* Occasions offered when a product can be personalised */
  occasions: ["Birthday", "Thank you", "With love", "Congratulations", "Get well soon", "Just because"],


  /* ===== COLLABORATE ===== */
  collabIntro: "Interested in working together on custom fashion and fabric capsules, interior wallpaper and tiles, hand-painted nail collections, murals or bespoke merchandise? Share your idea below.",
  collabTypes: ["Fashion & fabric capsule", "Interior wallpaper & tiles", "Hand-painted nail collection", "Mural or public art", "Bespoke merchandise", "Art commission", "Licensing", "Exhibition", "Creative partnership", "Custom product enquiry"],
  collabWays: [
    "Custom printed fabrics, headwraps and apparel capsules",
    "Bespoke wallpaper, bathroom tiles and woven carpets or mats",
    "Signature press-on nail sets for shoots and events",
    "Original stretched canvases and archival prints",
    "Commissions, licensing and exhibitions"
  ],

  /* ===== NAIL ART ===== */
  /* Ready-made sets. price: a number, or "" to show "Ask for price". */
  sets: [
    { name: "Wild Print Set", price: "", note: "Hand-painted stiletto press-ons in bold animal prints, in a clear-lid box with file and adhesive tabs.", image: "images/nails/animal-print.jpg", ratio: "3/4" },
    { name: "Zebra Stiletto Set", price: "", note: "Ten hand-painted stiletto press-ons in five zebra designs: green, grey, teal, mint and blush.", image: "images/nails/zebra_packaged.jpg", image2: "images/nails/zebra_flatlay.jpg" },
    { name: "Green Long Square Set", price: "", note: "Eight hand-painted long square press-ons: drip, heart-swirl, dark-green French and marble.", image: "images/nails/green_packaged.jpg", image2: "images/nails/green_flatlay.jpg" },
    { name: "Character Mask Set", tag: "Portfolio piece", note: "A custom character-inspired set, shown as part of my nail portfolio.", image: "images/nails/masks.jpg", ratio: "8/7" },
    { name: "Green Portal Set", tag: "Portfolio piece", note: "A custom green set with hand-painted characters, shown as part of my nail portfolio.", image: "images/nails/rm-a.jpg", image2: "images/nails/rm-b.jpg", ratio: "3/4" }
  ],


  /* ===== THE TAROT COLLECTION =====
     Add one line per card. Your own words go in "interpretation". Nothing generic is filled in for you. */
  tarotIntro: "An original illustrated tarot deck, drawn and interpreted in my own voice.",
  /* Shown under the tarot intro. Say how the deck was made, in your words. Leave "" to hide it. */
  tarotNote: "Digital art: the tarot deck is created digitally, separate from my hand-made paintings and drawings in the Art gallery.",
  /* TO ADD A CARD: put the image in images/tarot/ and copy one line below, changing the name and image. */
  /* CARD BACKS people can choose from. Add one line per back design (put the image in images/tarot/). */
  tarotBacks: [
    { name: "Blue tile", image: "images/tarot/back.jpg" }
  ],
  customBackText: "Want something that is yours? A name, a pattern, a colour story or a photo. Describe it and I will design a custom back for your deck.",
  tarotBack: "images/tarot/back.jpg",
  tarot: [
    { number: "", name: "Letsatsi", image: "images/tarot/letsatsi.jpg", keywords: "", interpretation: "" },
    { number: "", name: "Ke Moya", image: "images/tarot/ke-moya.jpg", keywords: "", interpretation: "" },
    { number: "", name: "Bokgoshi", image: "images/tarot/bokgoshi.jpg", keywords: "", interpretation: "" },
    { number: "", name: "Tiesha Motse", image: "images/tarot/tiesha-motse.jpg", keywords: "", interpretation: "" },
    { number: "", name: "Rapela", image: "images/tarot/rapela.jpg", keywords: "", interpretation: "" },
    { number: "", name: "Ngwedi", image: "images/tarot/ngwedi.jpg", keywords: "", interpretation: "" },
    { number: "", name: "Leboga", image: "images/tarot/leboga.jpg", keywords: "", interpretation: "" },
    { number: "", name: "Boloyi", image: "images/tarot/boloyi.jpg", keywords: "", interpretation: "" },
    { number: "", name: "Boprofeta", image: "images/tarot/boprofeta.jpg", keywords: "", interpretation: "" },
    { number: "", name: "Xaxa Mafoto", image: "images/tarot/xaxa-mafoto.jpg", keywords: "", interpretation: "" }
  ],

  /* Deck presentation. status is shown on each card so visitors know what is real:
     "Concept" = an idea in development, "Planned" = intended, "Available" = can be enquired about now. */
  deck: [
    { title: "Printed deck",             text: "The full illustrated deck, professionally printed.",           status: "Planned" },
    { title: "Packaging",                text: "A box design that carries the same artistic world.",            status: "Concept" },
    { title: "Companion booklet",        text: "My own interpretations of each card, in my words.",             status: "Concept" },
    { title: "Prints & related products", text: "Individual cards as art prints, stationery and keepsakes.",    status: "Planned" }
  ],

  /* ===== PRINTS & OBJECTS CARDS (edit, add or delete lines) ===== */
  objects: [
    { title: "Fine-art prints",    text: "Archival-style prints and posters in selected sizes." },
    { title: "Wearable art",       text: "T-shirts, hoodies, robes, scarves, headwraps and bags." },
    { title: "Home & interiors",   text: "Cushions, curtains, mugs, plates and decorative pieces." },
    { title: "Paper & stationery", text: "Greeting cards, postcards, stickers and bookmarks." },
    { title: "Keepsakes",          text: "Magnets, keyrings and small illustrated gifts." },
    { title: "Made personal",      text: "Selected pieces with a name, greeting or message." }
  ],
  printsTitle: "Prints & portraits",
  printsText: "Family portraits, prints and printables made from my art, and custom nail designs. More ways to wear and keep my art are on their way.",

  /* CONTACT: fill in what you want to show. Empty ones are hidden. */
  email: "",
  whatsapp: "",       // "27" + number without the first 0, no spaces, e.g. "27821234567". While empty, order buttons are hidden.
  instagram: "",      // full link, e.g. https://instagram.com/yourname
  tiktok: ""          // full link, e.g. https://tiktok.com/@yourname
};
