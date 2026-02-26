import mongoose from "mongoose";
import dotenv from "dotenv";
import { Product } from "./models/Product.js";

dotenv.config();

// Shorthand helper
const u = (id) => `https://images.unsplash.com/photo-${id}?w=600&q=80`;

// ── Image pools (4 per product, picked from relevant pool) ──────────────────
const PHONE  = [u("1510557880182-3d4d3cba35a5"), u("1511707171634-5f897ff02aa9"), u("1592750475338-74b7b21085ab"), u("1610945415295-d9bbf067e59c"), u("1598327105666-5b89351aff97"), u("1565849904461-04a58ad377e0"), u("1532899963-1e3d0b2ae8cc"), u("1554435493-93422e8220c8")];
const LAPTOP = [u("1517336714731-489689fd1ca8"), u("1496181133206-80ce9b88a853"), u("1541807084-5c52b6b3adef"), u("1593642632559-0c6d3fc62b89"), u("1587614382346-4ec70e388b28"), u("1531297484001-80022131f5a1"), u("1484788984921-03950022c9ef")];
const SCREEN = [u("1593359677879-a4bb92f829e1"), u("1527443224154-c4a3942d3acf"), u("1593642632559-0c6d3fc62b89"), u("1587614382346-4ec70e388b28"), u("1517336714731-489689fd1ca8"), u("1496181133206-80ce9b88a853")];
const CAMERA = [u("1516035069371-29a1b244cc32"), u("1502920917128-1aa500764cbd"), u("1471341971476-ae15ff5dd4ea"), u("1564466809380-4f4f9e22d35e"), u("1533473359331-0135ef1b58bf"), u("1520390138845-fd2d229dd553")];
const AUDIO  = [u("1505740420928-5e560c06d30e"), u("1484704849700-f032a568e944"), u("1577174881658-0f30ed549adc"), u("1572635196237-14b3f281503f"), u("1546435770-a3e426bf472b"), u("1583394293253-c2e31a4cb0ea"), u("1600294037681-c80b4cb5b434")];
const GADGET = [u("1544244015-0df4b3ffc6b0"), u("1561154464-82e9adf32764"), u("1572635196237-14b3f281503f"), u("1600294037681-c80b4cb5b434"), u("1546868871-7041f2a55e12"), u("1523275335684-37898b6baf30")];
const GAMING = [u("1542744094-3a31f272c490"), u("1547949003-9792a18a2601"), u("1612287230202-1ff1d85d1bdf"), u("1593305841991-05c297ba4575"), u("1616588589676-62b3bd4ff6d2"), u("1598550476439-6847ef8efa80"), u("1605559424843-9073199d07d3")];
const SHOES  = [u("1542291026-7eec264c27ff"), u("1606107557195-0e29a4b5b4aa"), u("1595950653106-6c9ebd614d3a"), u("1491553895911-0055eca6402d"), u("1608231387042-66d1773d3028"), u("1539185441755-769473a23570"), u("1460353581641-37baddab0fa2"), u("1581101767113-1677fc2beaa8")];
const CLOTH  = [u("1596755094514-f87e34085b2c"), u("1602810316498-ab67cf68c8e1"), u("1556821840-3a63f15732ce"), u("1565693413579-8ff3fdc1b03b"), u("1521572163474-6864f9cf17ab"), u("1503341733017-1901578f9f1e"), u("1582791694770-cbdc9dda338f"), u("1542272604-787c3835535d")];
const WATCH  = [u("1546868871-7041f2a55e12"), u("1523275335684-37898b6baf30"), u("1524592094714-0f0654e20314"), u("1434493789847-2f02dc6ca35d"), u("1539874754764-5a96559165b0"), u("1619134778706-7015533a21e6")];
const BAG    = [u("1553062407-98eeb64c6a62"), u("1491553895911-0055eca6402d"), u("1622560480654-d96214fdc887"), u("1548036328-c9fa89d128fa"), u("1598033129183-c4f50c736f10")];
const KITCH  = [u("1495474472287-4d71bcdd2085"), u("1497515114629-f71d768fd07c"), u("1556909114-f6e7ad7d3136"), u("1585386959984-a4155224a1ad"), u("1556909172-54557c7e4fb7"), u("1585238342024-78d387f4a707"), u("1556909211-36987daf7b4d"), u("1585385769703-6bb05c0e77e8"), u("1442512595331-e89e73853f31"), u("1584622781564-1d987f7333c1")];
const HOME   = [u("1558618666-fcd25c85cd64"), u("1584622781564-1d987f7333c1"), u("1574185736165-fe38ca4e8872"), u("1493238792557-8f3bfcae8af0"), u("1484154218962-a197022b5858"), u("1556912172-45b7abe8b7e1")];
const BOOKS  = [u("1544947950-fa07a98d237f"), u("1481627834876-b7833e8f5570"), u("1524995997946-a1c2e315a42f"), u("1512820790803-83ca734da794"), u("1543002588-bfa74002ed7e"), u("1497633762265-9d179a990aa6"), u("1476275466078-4cad320e1b56"), u("1507842217343-583bb2f6b18e"), u("1553729459-efe14ef6055d"), u("1541963463532-d68292c34b19"), u("1589998059171-988d887df646"), u("1456513080510-7bf3a84b82f8")];
const FITNS  = [u("1571019613454-1cb2f99b2d8b"), u("1517836357463-d25dfeac3438"), u("1534438327276-14e5300c3a48"), u("1598300042247-d088f8ab3a91"), u("1517838277536-f5f99be501cd"), u("1526506118085-60ce8714f8c5"), u("1571019614242-c5c5dee9f50b"), u("1574279606130-09958dc756f7"), u("1461896836934-ffe607ba8211"), u("1554284126-aa88f22d8b74"), u("1579364046732-c21c2177730d"), u("1587401152168-b5f7b42d42d0"), u("1518611012118-696072aa579a"), u("1544367567-0f2fcb009e0b"), u("1506629082955-511b1aa562c8")];
const BEAUTY = [u("1556228578-8c89e6adf883"), u("1620916566398-39f1143ab7be"), u("1596462502278-27bfdc403348"), u("1591019479261-1a103585c559"), u("1503951914875-452162b0f3f1"), u("1621607156023-b0a0ce49a16a"), u("1571781926291-c477ebfd024b"), u("1522335789203-aabd1fc54bc9"), u("1583209814683-c023dd293cc6"), u("1598440947619-2c35fc9aa908"), u("1555820585-abfb48b394b2"), u("1625093614-0a4de073acf8")];
const TOYS   = [u("1530099486328-e021101a494a"), u("1587654780291-39c9404d746b"), u("1558618047-3d38e9ca71c2"), u("1545558036-9cde63bea589"), u("1584464457344-3b43b1dc3b57"), u("1566576912321-d4e455c4e5e8")];
const SUPP   = [u("1593095948071-474c5cc2989d"), u("1579722821273-0f6c7d44362f"), u("1517838277536-f5f99be501cd"), u("1571019613454-1cb2f99b2d8b")];

// picks 4 consecutive items starting at offset, wrapping around
const pick = (pool, offset = 0) => {
  const n = pool.length;
  return [0, 1, 2, 3].map((i) => ({
    id: `seed-${offset}-${i}`,
    url: pool[(offset + i) % n],
  }));
};

// ── 100 new products (no duplicates with existing 34) ────────────────────────
const newProducts = [

  // ── Electronics ─────────────────────────────────────────
  {
    title: "Google Pixel 8 Pro (256GB) — Obsidian",
    about: "The smartest Pixel yet, powered by Google Tensor G3 chip. 50MP triple rear camera system with Pro-level telephoto. Temperature sensor, dust and water resistant (IP68). 7 years of OS and security updates. 5000mAh battery with 30W fast wired charging.",
    category: "Electronics", price: 106999, stock: 18, sold: 32,
    images: pick(PHONE, 0),
  },
  {
    title: "OnePlus 12 5G (256GB) — Silky Black",
    about: "Snapdragon 8 Gen 3 processor, 50MP Hasselblad co-tuned triple camera, and a 6.82-inch 2K ProXDR AMOLED display at 120Hz. 5400mAh battery with industry-leading 100W SUPERVOOC charging. Dust and water resistant (IP65).",
    category: "Electronics", price: 64999, stock: 22, sold: 55,
    images: pick(PHONE, 2),
  },
  {
    title: "Realme Narzo 70 Pro 5G (128GB) — Glass Gold",
    about: "MediaTek Dimensity 7050 processor with a stunning 6.67-inch 120Hz AMOLED display. 50MP Sony IMX890 OIS camera with AI scene enhancement. 45W SUPERVOOC charging fills 50% in 28 minutes. Slim 7.99mm profile with AG glass back.",
    category: "Electronics", price: 23999, stock: 40, sold: 120,
    images: pick(PHONE, 4),
  },
  {
    title: "Dell XPS 15 (2024) Intel Core i7 — Platinum Silver",
    about: "15.6-inch InfinityEdge OLED display with 3.5K resolution and 100% DCI-P3 colour. 12th Gen Intel Core i7-12700H, NVIDIA GeForce RTX 3050 Ti, 16GB DDR5 RAM, 512GB SSD. Thunderbolt 4, SD card reader, fingerprint reader.",
    category: "Electronics", price: 149999, stock: 7, sold: 12,
    images: pick(LAPTOP, 0),
  },
  {
    title: "HP Spectre x360 14 2-in-1 Laptop — Nightfall Black",
    about: "Ultra-premium 2-in-1 convertible with 13.5-inch OLED display, Intel Core i7-1355U, Intel Iris Xe Graphics, 16GB RAM, 1TB SSD. Stylish gem-cut design with 360° hinge. HP Tilt Pen included. Up to 17 hours battery life.",
    category: "Electronics", price: 139999, stock: 5, sold: 8,
    images: pick(LAPTOP, 2),
  },
  {
    title: "Asus ROG Strix G15 Gaming Laptop — Eclipse Gray",
    about: "AMD Ryzen 9 6900HX, NVIDIA GeForce RTX 3070 Ti 8GB, 16GB DDR5 4800MHz RAM, 1TB NVMe SSD. 15.6-inch FHD IPS 300Hz display. ROG Intelligent Cooling with liquid metal. Per-key RGB keyboard. Wi-Fi 6E and Bluetooth 5.2.",
    category: "Electronics", price: 139990, stock: 9, sold: 18,
    images: pick(LAPTOP, 4),
  },
  {
    title: "Samsung 65\" The Frame QLED 4K Smart TV (2024)",
    about: "A TV that becomes art when not in use. 65-inch QLED 4K display with 100% Colour Volume and Quantum Dot technology. Art Mode displays artwork and photography. Slim One Connect Box. Compatible with all major voice assistants.",
    category: "Electronics", price: 149999, stock: 6, sold: 10,
    images: pick(SCREEN, 0),
  },
  {
    title: "LG UltraGear 27\" QHD 165Hz IPS Gaming Monitor",
    about: "27-inch QHD (2560×1440) IPS Nano panel with 1ms GTG response time and 165Hz refresh rate. NVIDIA G-Sync and AMD FreeSync Premium certified. sRGB 99% colour gamut. USB-C with 90W Power Delivery. Tilt, height and pivot adjustable stand.",
    category: "Electronics", price: 32999, stock: 15, sold: 35,
    images: pick(SCREEN, 2),
  },
  {
    title: "GoPro HERO12 Black Action Camera",
    about: "5.3K60 and 4K120 video with HyperSmooth 6.0 stabilisation — no mount needed. Largest image sensor in HERO history. HDR video and photos. Cloud-connected via GoPro Subscription. Up to 70-minute recording in water to 10m without a housing. TimeWarp 3.0.",
    category: "Electronics", price: 36990, stock: 20, sold: 48,
    images: pick(CAMERA, 0),
  },
  {
    title: "DJI Mini 4 Pro Drone (RC-N2 Remote)",
    about: "Under 249g — no registration required in most countries. 4K/60fps HDR video with a 1/1.3-inch CMOS sensor. Omnidirectional obstacle sensing. 34-minute max flight time. ActiveTrack 360°, Hyperlapse, and 100Mbps video bitrate.",
    category: "Electronics", price: 74900, stock: 8, sold: 16,
    images: pick(CAMERA, 2),
  },
  {
    title: "Kindle Paperwhite 11th Gen (16GB) — Denim",
    about: "The thinnest, lightest Kindle Paperwhite ever. 6.8-inch 300 ppi glare-free display, adjustable warm light. Waterproof (IPX8) — reads in the bath or by the pool. Up to 10 weeks of battery life. Stores thousands of books. USB-C charging.",
    category: "Electronics", price: 13999, stock: 60, sold: 200,
    images: pick(GADGET, 0),
  },
  {
    title: "Bose QuietComfort 45 Wireless Headphones — Triple Black",
    about: "World-class noise cancellation meets high-fidelity audio. TriPort acoustic architecture delivers full, rich sound. Aware Mode lets in the world around you. Up to 24 hours battery. Connects to 2 Bluetooth devices at once. Lightweight, plush earcups.",
    category: "Electronics", price: 29990, stock: 25, sold: 80,
    images: pick(AUDIO, 0),
  },
  {
    title: "Logitech MX Master 3S Wireless Mouse — Graphite",
    about: "8000 DPI MagSpeed electromagnetic scroll wheel that is near silent. Ergonomic design with customisable side thumb wheel. Works on any surface including glass. Connect via Bluetooth or USB receiver. Up to 70-day battery life. Works across multiple computers with Easy-Switch.",
    category: "Electronics", price: 9995, stock: 45, sold: 150,
    images: pick(GADGET, 2),
  },
  {
    title: "Anker PowerCore 26800mAh Portable Charger",
    about: "26800mAh ultra-high capacity powers an iPhone 15 over 6 times and a Galaxy S24 over 4 times. Three USB outputs charge 3 devices simultaneously. 30W USB-C PD port charges a MacBook. Dual micro USB input for fast recharging. MultiProtect safety system.",
    category: "Electronics", price: 3999, stock: 80, sold: 320,
    images: pick(GADGET, 4),
  },
  {
    title: "Samsung T7 Shield Portable SSD (2TB) — Beige",
    about: "Rugged IP65 rating resists dust, dirt, and splashing water. Blazing read speeds up to 1050MB/s and write speeds up to 1000MB/s. USB 3.2 Gen 2 interface. Compatible with PCs, Macs, smartphones, and gaming consoles. 256-bit AES hardware encryption.",
    category: "Electronics", price: 11999, stock: 30, sold: 68,
    images: pick(GADGET, 2),
  },
  {
    title: "Marshall Emberton III Portable Bluetooth Speaker — Black",
    about: "True stereo sound with two tweeters and two woofers. 32+ hours of wireless playtime from a single charge. IP67 dustproof and waterproof — fully submersible. Multi-directional audio for 360° sound. Bluetooth 5.3 with 10m range. USB-C charging.",
    category: "Electronics", price: 14999, stock: 30, sold: 75,
    images: pick(AUDIO, 3),
  },
  {
    title: "TP-Link Archer AX73 Wi-Fi 6 Router (6-Stream)",
    about: "AX5400 class dual-band Wi-Fi 6 router. Speeds up to 4804 Mbps on 5GHz and 574 Mbps on 2.4GHz. 6 high-gain antennas and MU-MIMO for simultaneous multi-device connections. OFDMA reduces latency. Supports Alexa voice control. HomeCare security included.",
    category: "Electronics", price: 8499, stock: 25, sold: 45,
    images: pick(SCREEN, 4),
  },
  {
    title: "Ring Video Doorbell Pro 2 (Wired)",
    about: "Radar-powered 3D motion detection identifies persons, packages, and vehicles. Head-to-Toe HD+ video with colour night vision. Two-way talk with noise cancellation. Real-time alerts to your phone. Works with Alexa. Quick Replies let the doorbell answer for you.",
    category: "Electronics", price: 14999, stock: 20, sold: 38,
    images: pick(GADGET, 0),
  },
  {
    title: "Logitech C920x HD Pro Webcam (1080p/30fps)",
    about: "Full 1080p/30fps video with H.264 compression for smooth video calls. Dual stereo microphones with noise reduction for clear audio. Automatic light correction for any environment. Works with Zoom, Teams, and Google Meet. Universal clip fits laptops, monitors, and tripods.",
    category: "Electronics", price: 6995, stock: 40, sold: 130,
    images: pick(GADGET, 4),
  },
  {
    title: "Anker USB-C Hub 10-in-1 (4K HDMI, 100W PD)",
    about: "Expands one USB-C port into 10: 4K HDMI, VGA, 3× USB-A 3.0, USB-C data, 100W Power Delivery, SD and microSD card readers, and 3.5mm audio. Compact aluminium design. Plug-and-play. Compatible with MacBook, iPad Pro, Dell XPS, and more.",
    category: "Electronics", price: 3499, stock: 60, sold: 180,
    images: pick(GADGET, 2),
  },

  // ── Fashion ──────────────────────────────────────────────
  {
    title: "H&M Regular Fit Pullover Hoodie — Dark Navy",
    about: "Relaxed fit pullover hoodie in soft cotton-blend fabric. Features a lined hood, front kangaroo pocket, and ribbed cuffs and hem. Brushed inside for extra warmth. Machine washable. A versatile everyday essential for layering.",
    category: "Fashion", price: 1799, stock: 100, sold: 450,
    images: pick(CLOTH, 0),
  },
  {
    title: "Puma Men's Active Woven Track Pants — Black",
    about: "Lightweight woven fabric with a smooth, comfortable feel. Elastic waistband with drawcord for a secure fit. Side pockets and back pocket. Tapered leg with side stripes. Suitable for training, jogging, or casual wear. Machine washable.",
    category: "Fashion", price: 2499, stock: 75, sold: 280,
    images: pick(CLOTH, 2),
  },
  {
    title: "Woodland Men's Camel Leather Derby Shoes",
    about: "Genuine full-grain leather upper with durable rubber outsole. Lace-up closure for a secure fit. Cushioned insole for all-day comfort. Suitable for formal and smart-casual occasions. Iconic Woodland craftsmanship trusted for decades.",
    category: "Fashion", price: 3995, stock: 50, sold: 165,
    images: pick(SHOES, 0),
  },
  {
    title: "Titan Raga Women's Analog Watch — Rose Gold Bracelet",
    about: "Elegant bracelet-style watch with a rose gold stainless steel case and strap. 28mm case diameter with mineral crystal glass. Water resistant to 30m. Japanese quartz movement. Mother-of-pearl dial with stone embellishments. 2-year warranty.",
    category: "Fashion", price: 4995, stock: 35, sold: 90,
    images: pick(WATCH, 0),
  },
  {
    title: "Peter England Men's Slim Fit Blazer — Charcoal",
    about: "Slim-fit single-breasted blazer in a premium polyester-viscose blend. Two-button closure, notch lapel, and three external pockets. Fully lined with subtle checked lining. Suitable for formal occasions, office wear, and events. Dry clean only.",
    category: "Fashion", price: 4999, stock: 28, sold: 72,
    images: pick(CLOTH, 4),
  },
  {
    title: "Arrow Men's Slim Fit Formal Shirt — Sky Blue",
    about: "100% premium cotton formal shirt with a slim-fit silhouette. Spread collar, single chest pocket, and French placket. Wrinkle-resistant fabric for a crisp look all day. Machine washable. Perfect with formal trousers or chinos.",
    category: "Fashion", price: 1799, stock: 90, sold: 320,
    images: pick(CLOTH, 6),
  },
  {
    title: "Fastrack Guys Aviator Sunglasses — Gold/Brown",
    about: "Classic metal frame aviator sunglasses with brown gradient polycarbonate lenses. UV400 protection against both UVA and UVB rays. Lightweight stainless steel frame with adjustable nose pads. Spring hinges for a comfortable fit.",
    category: "Fashion", price: 1295, stock: 60, sold: 230,
    images: pick(SHOES, 6),
  },
  {
    title: "UCB Men's Relaxed Fit Graphic Sweatshirt — Grey Melange",
    about: "Soft cotton-polyester blend sweatshirt with a bold graphic print. Relaxed fit with ribbed crewneck, cuffs, and hem. Made with at least 50% organic cotton. Machine washable. A casual staple from United Colors of Benetton.",
    category: "Fashion", price: 2299, stock: 65, sold: 195,
    images: pick(CLOTH, 2),
  },
  {
    title: "Hidesign New Orleans Slim Leather Wallet — Tan",
    about: "Handcrafted from full-grain vegetable-tanned leather that ages beautifully. 8 card slots, 2 currency compartments, and an ID window. Slim profile fits comfortably in front pocket. RFID blocking lining. Made in India with over 35 years of expertise.",
    category: "Fashion", price: 2250, stock: 40, sold: 110,
    images: pick(BAG, 2),
  },
  {
    title: "Campus OxyFit Men's Sports Running Shoes — White/Blue",
    about: "Phylon midsole for lightweight cushioning and shock absorption. Breathable mesh upper with synthetic overlays for durability. Non-marking EVA outsole with multi-directional traction. Ideal for running, gym, and casual wear. Available in sizes 6–11.",
    category: "Fashion", price: 1799, stock: 80, sold: 380,
    images: pick(SHOES, 2),
  },
  {
    title: "Crocs Classic Clog (Unisex) — Sea Glass Green",
    about: "Iconic clog made with Croslite foam for lightweight cushioning. Pivoting heel strap for a more secure fit. 13 ventilation holes allow water and debris to drain. Odour-resistant and easy to clean. Fits true to size. The original comfort clog since 2002.",
    category: "Fashion", price: 4299, stock: 55, sold: 175,
    images: pick(SHOES, 4),
  },
  {
    title: "Allen Solly Men's Regular Fit Chino Trousers — Khaki",
    about: "Premium cotton-stretch fabric for comfort and durability. Regular fit with a mid-rise waistband. 4-pocket styling with a hook-and-bar closure. Machine washable. Versatile trousers that pair well with formal shirts, polos, and casual tees.",
    category: "Fashion", price: 2499, stock: 70, sold: 260,
    images: pick(CLOTH, 0),
  },
  {
    title: "Zodiac Women's Genuine Leather Crossbody Bag — Cognac",
    about: "Handcrafted from genuine leather with a clean, structured silhouette. Adjustable crossbody strap and top-zip closure. Internal: 1 main compartment with card slots and slip pocket. Metal feet at base protect the bag. Signature Zodiac hardware.",
    category: "Fashion", price: 5999, stock: 20, sold: 45,
    images: pick(BAG, 0),
  },
  {
    title: "Jack & Jones Men's Slim Linen Shirt — White",
    about: "60% linen, 40% cotton — naturally breathable and cool in warm weather. Slim fit, button-down collar, and chest pocket. Slightly rolled-up sleeve look finished with a button tab. Machine washable at 30°C. Perfect for summer days and vacation wear.",
    category: "Fashion", price: 1999, stock: 55, sold: 140,
    images: pick(CLOTH, 6),
  },
  {
    title: "Puma Essentials Small Logo Men's T-Shirt — Burgundy",
    about: "100% cotton jersey for soft, breathable comfort. Regular fit with a crew neckline. Small Puma cat logo at chest. Ribbed collar with internal taping for durability. Machine washable. A timeless basic that pairs with anything.",
    category: "Fashion", price: 999, stock: 120, sold: 480,
    images: pick(CLOTH, 4),
  },

  // ── Home & Kitchen ────────────────────────────────────────
  {
    title: "Bajaj PCX 3 Delux Rice & Vegetable Cooker (1.8L)",
    about: "1.8L capacity — cooks rice for up to 4 servings. Automatic keep-warm function after cooking. Non-stick aluminium cooking bowl for easy cleaning. Includes measuring cup and rice serving spatula. 700W power with overheat protection.",
    category: "Home & Kitchen", price: 1149, stock: 65, sold: 310,
    images: pick(KITCH, 0),
  },
  {
    title: "Morphy Richards AT-201 800W 2-Slice Pop-Up Toaster",
    about: "6 browning levels from light to dark. Removable crumb tray for easy cleaning. Auto pop-up and cancel function. Reheat and defrost settings. High-lift feature for smaller bread slices. Cord storage for clutter-free countertops. 2-year warranty.",
    category: "Home & Kitchen", price: 1299, stock: 80, sold: 420,
    images: pick(KITCH, 2),
  },
  {
    title: "Amazon Echo Dot (5th Gen) with Alexa — Charcoal",
    about: "Our best-sounding Echo Dot yet with improved bass and clearer vocals. Ask Alexa to play music, set timers, get news, control smart home devices, and make calls. Motion detection detects when you enter the room and triggers routines automatically. Privacy controls built in.",
    category: "Home & Kitchen", price: 4499, stock: 90, sold: 520,
    images: pick(HOME, 0),
  },
  {
    title: "Philips Hue White Ambiance Smart LED Bulb E27 (3-Pack)",
    about: "Control warm to cool white light from 2700K to 6500K using the Hue app or Alexa/Google. Schedule lights to turn on/off automatically. Energy-saving LED uses up to 80% less energy than traditional bulbs. Lasts up to 25,000 hours. Requires Hue Bridge for full functionality.",
    category: "Home & Kitchen", price: 4299, stock: 50, sold: 190,
    images: pick(HOME, 2),
  },
  {
    title: "KENT Grand Plus 8L RO+UV+UF Water Purifier",
    about: "Multiple purification using RO+UV+UF+TDS Control removes dissolved impurities, bacteria, viruses, and chemicals. Saves up to 50% water compared to conventional RO purifiers. 8L tank capacity. 20 litres/hour purification. 4 years free service. FDA approved food-grade plastic.",
    category: "Home & Kitchen", price: 14999, stock: 20, sold: 65,
    images: pick(HOME, 4),
  },
  {
    title: "Wonderchef Nutri-Blend 600W Personal Blender (400ml) — Red",
    about: "600W motor blends fruits, vegetables, nuts, and seeds in seconds. 400ml BPA-free unbreakable jar doubles as a travel sipper. Stainless steel 4-blade assembly for smooth results. Easy twist and lock mechanism. Dishwasher-safe components. Compact countertop design.",
    category: "Home & Kitchen", price: 2299, stock: 55, sold: 280,
    images: pick(KITCH, 4),
  },
  {
    title: "Havells Stealth 1200mm 70W Ceiling Fan — Antique Brass",
    about: "Aerodynamically designed aluminium blades for maximum air delivery. Double ball bearing for silent, vibration-free operation. 5-speed fan with easy regulator compatibility. Decorative antique brass finish suits modern and classic interiors. 2-year warranty.",
    category: "Home & Kitchen", price: 2799, stock: 30, sold: 88,
    images: pick(HOME, 2),
  },
  {
    title: "Milton Thermosteel Flip Lid Flask 1L — Red",
    about: "Double-wall vacuum insulated stainless steel flask keeps beverages hot for 24 hours and cold for 24 hours. 1-litre capacity. Leak-proof flip lid design. No condensation on the outer surface. Rust-proof, durable, and easy to clean. BPA-free.",
    category: "Home & Kitchen", price: 849, stock: 100, sold: 520,
    images: pick(KITCH, 6),
  },
  {
    title: "Pigeon by Stovekraft Cruise 1800W Induction Cooktop",
    about: "1800W induction cooktop with 7 preset menus for Indian cooking. Touch panel with LED display. Auto-off and overheat protection. Compatible with all induction-compatible cookware. Feather touch controls with child safety lock. Lightweight and portable at just 1.2kg.",
    category: "Home & Kitchen", price: 1499, stock: 60, sold: 340,
    images: pick(KITCH, 2),
  },
  {
    title: "Cello FreshSpace 14-Piece Airtight Container Set",
    about: "BPA-free, food-safe polypropylene containers in 7 sizes from 300ml to 2000ml. Airtight snap-lock lids keep food fresh longer. Microwave and dishwasher safe (lids hand wash only). Stackable design saves cupboard space. Transparent body for easy identification.",
    category: "Home & Kitchen", price: 1199, stock: 70, sold: 290,
    images: pick(KITCH, 8),
  },
  {
    title: "Bosch Serie 2 6 kg 5 Star Front Load Washing Machine",
    about: "EcoSilence Drive motor is powerful, durable, and whisper-quiet. ActiveWater technology uses precisely the right amount of water. SpeedPerfect option reduces cycle time by up to 65%. AntiVibration side panels for stability on uneven floors. 15 wash programmes.",
    category: "Home & Kitchen", price: 28990, stock: 10, sold: 22,
    images: pick(HOME, 0),
  },
  {
    title: "Voltas 1.5 Ton 3 Star Inverter Split AC (185V Vectra Elite)",
    about: "Inverter compressor adjusts speed to maintain exact temperature, saving up to 35% electricity. 100% copper condenser coil for durability. Adjustable airflow, 4-way swing, and multi-stage filtration with dust, anti-bacterial, and HD filter. 5-year warranty on PCB.",
    category: "Home & Kitchen", price: 37490, stock: 12, sold: 30,
    images: pick(HOME, 4),
  },
  {
    title: "Wipro Garnet 12W LED Panel Light — Square (Pack of 3)",
    about: "12W LED panel provides bright, uniform light equivalent to a 100W incandescent bulb. 4000K neutral white. Recessed ceiling mounting for a clean, modern look. Energy saving with 50,000-hour lifespan. Easy installation with provided mounting kit.",
    category: "Home & Kitchen", price: 999, stock: 80, sold: 350,
    images: pick(HOME, 2),
  },
  {
    title: "Hindware Snowcrest 36-Inch Tower Fan with Remote — White",
    about: "Slim tower design delivers powerful airflow across a wide area. 3 fan speeds and 3 breeze modes. 7.5-hour timer and sleep mode. Oscillates 70° automatically. Remote control included. Ioniser releases healthy negative ions. Quiet operation at 45dB.",
    category: "Home & Kitchen", price: 4499, stock: 25, sold: 68,
    images: pick(HOME, 0),
  },
  {
    title: "Butterfly Desire 2L Table Top Wet Grinder — White",
    about: "2-litre capacity is ideal for dosa, idli batter, and chutney. Powerful 150W motor with 1400rpm drum speed. Stone rollers grind evenly and efficiently. Transparent drum lid for monitoring. 5 blades coconut scraper attachment included. Easy-to-remove drum for cleaning.",
    category: "Home & Kitchen", price: 3999, stock: 20, sold: 55,
    images: pick(KITCH, 4),
  },

  // ── Books ────────────────────────────────────────────────
  {
    title: "Rich Dad Poor Dad by Robert T. Kiyosaki — Paperback",
    about: "Rich Dad Poor Dad is the story of Robert Kiyosaki and his two dads — his real father (poor dad) and the father of his best friend (rich dad) — and the ways in which both men shaped his thoughts about money and investing. The #1 personal finance book of all time.",
    category: "Books", price: 349, stock: 200, sold: 1200,
    images: pick(BOOKS, 0),
  },
  {
    title: "The 48 Laws of Power by Robert Greene — Paperback",
    about: "Based on 3000 years of the history of power, this book distils the laws that masters, statesmen, courtiers, and seducers have used to acquire and maintain power. Amoral, cunning, ruthless, and instructive. A New York Times bestseller for years.",
    category: "Books", price: 499, stock: 150, sold: 680,
    images: pick(BOOKS, 3),
  },
  {
    title: "Think and Grow Rich by Napoleon Hill — Paperback",
    about: "Originally published in 1937, this timeless classic has sold over 100 million copies worldwide. Napoleon Hill draws on the philosophies of Andrew Carnegie, Henry Ford, Thomas Edison, and more to outline 13 principles for achieving success and accumulating wealth.",
    category: "Books", price: 299, stock: 180, sold: 890,
    images: pick(BOOKS, 6),
  },
  {
    title: "The Subtle Art of Not Giving a F*ck by Mark Manson",
    about: "A counterintuitive approach to living a good life. Mark Manson argues that our key to happiness is not positivity but rather accepting that life is not perfect. The fix is to focus on what truly matters, letting go of the things that do not.",
    category: "Books", price: 449, stock: 130, sold: 750,
    images: pick(BOOKS, 2),
  },
  {
    title: "Ikigai: The Japanese Secret to a Long and Happy Life",
    about: "Héctor García and Francesc Miralles unlock the secrets of ikigai — the Japanese concept meaning 'a reason for being'. Drawing on conversations with the residents of the village with the world's highest proportion of centenarians, a blueprint for a happier, more purposeful life.",
    category: "Books", price: 299, stock: 160, sold: 820,
    images: pick(BOOKS, 4),
  },
  {
    title: "Sapiens: A Brief History of Humankind by Yuval Noah Harari",
    about: "From a renowned historian comes a groundbreaking narrative of humanity's creation and evolution — a #1 international bestseller — that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be human.",
    category: "Books", price: 599, stock: 110, sold: 560,
    images: pick(BOOKS, 8),
  },
  {
    title: "The 4-Hour Workweek by Timothy Ferriss — Paperback",
    about: "Forget the old concept of retirement and the reward-deferred life plan. There is a new 4-hour work week model and Tim Ferriss, worth millions, shares his story and guides you to join the New Rich. Learn the precise rules and actions to escape the 9-to-5 grind.",
    category: "Books", price: 399, stock: 90, sold: 440,
    images: pick(BOOKS, 1),
  },
  {
    title: "Can't Hurt Me: Master Your Mind by David Goggins",
    about: "For David Goggins, childhood was a nightmare of poverty, prejudice, and physical abuse. Despite all that, he took control of his life, becoming a Navy SEAL, Army Ranger, and Air Force Tactical Air Controller. He became the only man to complete Navy SEAL training, Army Ranger School, and Air Force TACP.",
    category: "Books", price: 499, stock: 100, sold: 510,
    images: pick(BOOKS, 5),
  },
  {
    title: "The Power of Now by Eckhart Tolle — Paperback",
    about: "To make the journey into The Power of Now we will need to leave our analytical mind and its false created self, the ego, behind. Although the journey is challenging, Eckhart Tolle offers simple language and a question-and-answer format to guide us. Over 5 million copies sold.",
    category: "Books", price: 299, stock: 140, sold: 670,
    images: pick(BOOKS, 7),
  },
  {
    title: "Man's Search for Meaning by Viktor E. Frankl — Paperback",
    about: "A prominent Viennese psychiatrist before the war, Viktor Frankl was uniquely able to observe the way that both he and others in Auschwitz coped with the experience. This book has been called 'one of the outstanding contributions to psychological literature'.",
    category: "Books", price: 249, stock: 170, sold: 730,
    images: pick(BOOKS, 10),
  },

  // ── Sports & Fitness ─────────────────────────────────────
  {
    title: "Cosco Titanium Badminton Racket Set (2 Rackets + 3 Shuttles)",
    about: "Aluminium alloy shaft and frame for durability and lightweight handling. Full-length cover included. Ideal for beginners and recreational players. Grip size G4. 85g weight per racket. 3 feather shuttlecocks and carry bag included.",
    category: "Sports & Fitness", price: 999, stock: 80, sold: 310,
    images: pick(FITNS, 11),
  },
  {
    title: "Nivia Storm Football — Size 5 (Official Match Ball)",
    about: "32-panel machine-stitched design using PU foam lamination for consistent shape and flight. Butyl bladder for superior air retention. Suitable for training and recreational play on natural and artificial turf. FIFA-approved dimensions for Size 5.",
    category: "Sports & Fitness", price: 899, stock: 60, sold: 240,
    images: pick(FITNS, 10),
  },
  {
    title: "Yonex Aero Comfort 3 Badminton Shoes — White/Red",
    about: "Power Cushion technology absorbs shock and converts it to power for agile movement. Non-marking outsole with hexagonal pattern for multi-directional traction on court. Reinforced toe cap and lateral support. Breathable mesh upper. Tournament-approved.",
    category: "Sports & Fitness", price: 3999, stock: 35, sold: 95,
    images: pick(SHOES, 0),
  },
  {
    title: "Speedo Futura Biofuse Flexiseal Adult Swimming Goggles",
    about: "Innovative Biofuse frame flexes to follow the contours of your face for a comfortable, watertight seal. UV protection and anti-fog coating for clear underwater vision. Adjustable nose bridge fits a variety of face sizes. Includes a protective case.",
    category: "Sports & Fitness", price: 1299, stock: 50, sold: 155,
    images: pick(FITNS, 8),
  },
  {
    title: "RPM Speed Jump Rope — Adjustable Steel Wire (3m)",
    about: "Aircraft-grade steel wire with dual ball-bearing handles for frictionless, ultra-fast rotation. Ergonomic foam handles absorb vibration. Adjustable length up to 3m. Ideal for CrossFit, HIIT, boxing training, and double-unders. Includes carrying pouch.",
    category: "Sports & Fitness", price: 799, stock: 100, sold: 430,
    images: pick(FITNS, 6),
  },
  {
    title: "Cultsport Ab Roller Wheel with Anti-Slip Knee Mat",
    about: "Extra-wide 3.25-inch steel wheel with dual-grip handles for stability. Foam handles with textured grip prevent slipping during workouts. Includes thick foam knee pad for comfort. Works core, arms, shoulders, and back muscles simultaneously.",
    category: "Sports & Fitness", price: 599, stock: 90, sold: 380,
    images: pick(FITNS, 4),
  },
  {
    title: "Strauss Door Frame Pull-Up Bar (Adjustable, No Screws)",
    about: "Fits door frames 63–100cm wide with no screws, drilling, or permanent installation. Supports up to 120kg. Multi-grip positions for pull-ups, chin-ups, and hanging leg raises. Anti-slip rubber grips protect your door frame. Folds away for storage.",
    category: "Sports & Fitness", price: 999, stock: 70, sold: 290,
    images: pick(FITNS, 2),
  },
  {
    title: "TriggerPoint GRID Foam Roller (13 Inch) — Black",
    about: "Multi-density foam surface with 3 zones that mimic the feeling of a massage therapist's hands. Hollow core maintains shape and firmness under pressure. Used by professional athletes worldwide. Suitable for legs, back, and glutes. Supports up to 180kg.",
    category: "Sports & Fitness", price: 2999, stock: 45, sold: 130,
    images: pick(FITNS, 0),
  },
  {
    title: "Nike Dri-FIT ADV Running T-Shirt — Volt/Black",
    about: "Nike Dri-FIT ADV technology actively pulls sweat away from skin for fast evaporation. Engineered mesh is strategically placed for targeted ventilation. Raglan sleeves and underarm gussets allow unrestricted movement. Reflective Swoosh logo for low-light visibility.",
    category: "Sports & Fitness", price: 3495, stock: 55, sold: 165,
    images: pick(CLOTH, 0),
  },
  {
    title: "Under Armour HeatGear Men's Compression Shorts",
    about: "HeatGear fabric wicks sweat and dries fast. 4-way stretch construction moves with you in every direction. Anti-odour technology prevents the growth of odour-causing microbes. Flatlock seams reduce chafing. 9-inch inseam. Suitable for gym, running, and cycling.",
    category: "Sports & Fitness", price: 1999, stock: 65, sold: 200,
    images: pick(CLOTH, 4),
  },
  {
    title: "Reebok Training Gloves with Wrist Wrap — Medium",
    about: "Supple synthetic leather palm padding absorbs impact during lifting. Adjustable wrist wrap for stability and support. Ventilated back-of-hand design reduces heat and sweat. Easy-off pull tab. Machine washable. Suitable for weight training, cycling, and cross-training.",
    category: "Sports & Fitness", price: 1199, stock: 60, sold: 185,
    images: pick(FITNS, 4),
  },
  {
    title: "Decathlon 30L Sporta Duffle Bag — Black",
    about: "30L main compartment with a ventilated shoe pocket. Padded shoulder strap and carry handle. Side bottle holder and front zippered pocket for essentials. Wipe-clean interior lining. Lightweight at 0.4kg. Suitable for gym, swimming, and weekend travel.",
    category: "Sports & Fitness", price: 799, stock: 80, sold: 320,
    images: pick(BAG, 0),
  },
  {
    title: "Hydro Flask Wide Mouth 32oz Water Bottle — Pacific Blue",
    about: "TempShield double-wall vacuum insulation keeps beverages cold for 24 hours and hot for 12 hours. 18/8 pro-grade stainless steel with powder coat finish. BPA-free and phthalate-free. Wide mouth fits standard ice cubes. Leakproof cap. Lifetime warranty.",
    category: "Sports & Fitness", price: 4995, stock: 40, sold: 110,
    images: pick(FITNS, 6),
  },
  {
    title: "Optimum Nutrition Gold Standard 100% Whey (2kg) — Double Chocolate",
    about: "The world's best-selling protein powder. 24g of premium whey protein per serving — includes whey protein isolates as primary ingredient. 5.5g BCAAs and 4g glutamine and glutamic acid. Only 120 calories per serving. Mixes instantly with a spoon. 26 flavours available.",
    category: "Sports & Fitness", price: 4399, stock: 50, sold: 195,
    images: pick(SUPP, 0),
  },
  {
    title: "Everlast Pro-Style Elite Training Boxing Gloves (16oz)",
    about: "Premium synthetic leather shell with DuraFlex foam layering for superior impact absorption. Three-dimensionally moulded knuckle padding for comfort and safety. Breathable palm for reduced odour. Full-grip attachment bar. Adjustable Velcro wrist closure. Suitable for bag work, sparring, and pad work.",
    category: "Sports & Fitness", price: 2999, stock: 30, sold: 85,
    images: pick(FITNS, 8),
  },

  // ── Beauty & Personal Care ────────────────────────────────
  {
    title: "Lakme Absolute Matte Melt Lip Color — Berry Burst",
    about: "Ultra-matte, transfer-proof formula delivers bold colour that lasts 16 hours. Vitamin E enriched to keep lips moisturised. Applies smoothly without feathering. Lightweight, non-drying matte finish. Free from parabens and talc. Available in 20+ shades.",
    category: "Beauty & Personal Care", price: 499, stock: 150, sold: 680,
    images: pick(BEAUTY, 10),
  },
  {
    title: "L'Oreal Paris Infallible 24H Freshwear Foundation — W2 Light",
    about: "24-hour full coverage foundation with a freshwear formula that is SPF 25, transfer-proof, and sweat-proof. Breathable mesh technology feels weightless on skin. 35 shades for every skin tone. Dermatologist tested. Vegan formula, free from fragrance.",
    category: "Beauty & Personal Care", price: 899, stock: 120, sold: 480,
    images: pick(BEAUTY, 6),
  },
  {
    title: "Neutrogena Hydro Boost Water Gel Moisturizer (50ml)",
    about: "Oil-free water gel moisturizer with Hyaluronic Acid, which holds 1000× its weight in water. Absorbs instantly, replenishes and continuously locks in moisture. Non-comedogenic, fragrance-free, and suitable for sensitive skin. Lightweight texture leaves skin smooth and supple.",
    category: "Beauty & Personal Care", price: 799, stock: 100, sold: 410,
    images: pick(BEAUTY, 8),
  },
  {
    title: "Beardo Beard and Hair Growth Oil (50ml)",
    about: "Blend of 12 natural oils including argan, castor, almond, and bhringraj. Stimulates beard growth, reduces patchiness, and softens coarse beard hair. Non-greasy formula absorbs quickly. Suitable for all beard types and skin underneath. Dermatologically tested.",
    category: "Beauty & Personal Care", price: 449, stock: 90, sold: 355,
    images: pick(BEAUTY, 4),
  },
  {
    title: "WOW Skin Science Apple Cider Vinegar Shampoo (300ml)",
    about: "Cleanses scalp of residue buildup, balances pH, and promotes healthy, shiny hair. Infused with organic aloe vera and rosemary oil to nourish and strengthen strands. No sulphates, no parabens, no silicones. Suitable for all hair types including colour-treated.",
    category: "Beauty & Personal Care", price: 449, stock: 130, sold: 530,
    images: pick(BEAUTY, 2),
  },
  {
    title: "Forest Essentials Hydrating Facial Toner — Panchpushp (100ml)",
    about: "An Ayurvedic herbal formulation with a blend of five flowers — rose, jasmine, lotus, marigold, and ylang-ylang. Deeply hydrates and tones skin while reducing the appearance of pores. Alcohol-free. Suitable for normal to dry skin. pH-balancing formula.",
    category: "Beauty & Personal Care", price: 995, stock: 60, sold: 210,
    images: pick(BEAUTY, 0),
  },
  {
    title: "Biotique Bio Morning Nectar Flawless Moisturizer (190ml)",
    about: "Rich blend of pure honey, white orchid, sea algae, and wheat germ oil. Provides SPF 30 broad-spectrum protection. Fights visible signs of ageing and softens fine lines. Suitable for all skin types. 100% botanical ingredients. No harmful chemicals.",
    category: "Beauty & Personal Care", price: 299, stock: 140, sold: 560,
    images: pick(BEAUTY, 8),
  },
  {
    title: "Park Avenue Voyage Eau de Parfum (100ml)",
    about: "Top notes of bergamot and mandarin. Heart notes of lavender and geranium. Base notes of sandalwood and musk. Long-lasting, sophisticated fragrance inspired by the spirit of modern travel. Glass bottle with pump spray. Suitable for daily wear and formal occasions.",
    category: "Beauty & Personal Care", price: 599, stock: 70, sold: 260,
    images: pick(BEAUTY, 6),
  },
  {
    title: "Gillette Fusion5 ProGlide FlexBall Razor with 4 Refills",
    about: "5 anti-friction blades are thinner than a surgeon's scalpel. FlexBall technology responds to face contours for a close shave. Lubrastrip with a touch of Aloe for glide and comfort. Precision trimmer on back for under nose and sideburns. Includes 4 refill cartridges.",
    category: "Beauty & Personal Care", price: 999, stock: 80, sold: 340,
    images: pick(BEAUTY, 4),
  },
  {
    title: "Dove Men+Care Extra Fresh Body Wash (500ml)",
    about: "Clinically proven MICROMOISTURE technology to fight skin dryness even with daily use. Activated by the heat of the shower for an invigorating clean. Non-irritating and dermatologist tested. 1/4 moisturising cream formula leaves skin feeling hydrated. Fresh eucalyptus and birch scent.",
    category: "Beauty & Personal Care", price: 349, stock: 110, sold: 480,
    images: pick(BEAUTY, 2),
  },

  // ── Gaming ────────────────────────────────────────────────
  {
    title: "PlayStation 5 DualSense Wireless Controller — Midnight Black",
    about: "Haptic feedback lets you feel in-game actions like the pull of a bowstring or the sensation of driving. Adaptive triggers provide varying levels of resistance from buttons. Built-in microphone and USB-C charging. Up to 12-hour battery life. Motion sensors and touchpad.",
    category: "Gaming", price: 6990, stock: 35, sold: 120,
    images: pick(GAMING, 0),
  },
  {
    title: "Nintendo Switch OLED Model — Neon Blue/Neon Red",
    about: "7-inch OLED screen with vivid colours and wide viewing angles. 64GB of internal storage. Enhanced audio for handheld play. Wide adjustable stand for tabletop play. Wired LAN port for the dock. Play at home on TV, on the go, or on the table.",
    category: "Gaming", price: 29999, stock: 20, sold: 55,
    images: pick(GAMING, 2),
  },
  {
    title: "Secretlab TITAN Evo 2022 Gaming Chair — SoftWeave Fabric",
    about: "Patented 4-way L-ADAPT lumbar support follows your every movement. NEO Hybrid Leatherette or SoftWeave Plus fabric options. Full-length headrest pillow and magnetic lumbar system. 165° recline. Multi-tilt mechanism with 5-star aluminium base. Supports up to 180kg.",
    category: "Gaming", price: 46900, stock: 8, sold: 15,
    images: pick(GAMING, 4),
  },
  {
    title: "Corsair K95 RGB Platinum XT Mechanical Keyboard — Cherry MX Speed",
    about: "6 dedicated macro keys with Elgato Stream Deck software integration. Per-key RGB backlighting powered by ICUE software. Cherry MX Speed Silver switches for rapid actuation at 1.2mm. Detachable palm rest covered in soft textured leatherette. Brushed aluminium frame.",
    category: "Gaming", price: 19999, stock: 12, sold: 30,
    images: pick(GAMING, 1),
  },
  {
    title: "BenQ ZOWIE XL2546K 24.5\" 240Hz DyAc+ Gaming Monitor",
    about: "240Hz refresh rate with DyAc+ technology produces a near motion-blur-free image during fast movements. 0.5ms GtG response time. FPS-optimised Black eQualizer illuminates dark areas. S-Switch QuickMenu for instant display profiles. Shielding to block distractions.",
    category: "Gaming", price: 44990, stock: 7, sold: 14,
    images: pick(GAMING, 5),
  },
  {
    title: "Logitech G Pro X Superlight 2 DEX Gaming Mouse",
    about: "HERO 2 sensor tracks at up to 44,000 DPI with zero smoothing, filtering, or acceleration. Weighs just 60g. LIGHTSPEED wireless technology with 2ms report rate. Up to 95 hours battery life. 5 programmable buttons. PTFE feet for fluid glide.",
    category: "Gaming", price: 13995, stock: 18, sold: 45,
    images: pick(GAMING, 0),
  },
  {
    title: "Razer Kraken X Lite Multi-Platform Gaming Headset",
    about: "Custom-tuned 40mm Razer drivers for rich, clear audio. Lightweight at 250g — comfortable for all-day gaming sessions. Cardioid mic with flexible positioning and PC audio split adapter included. 3.5mm connection works with PC, Mac, Xbox, PlayStation, Nintendo Switch, and mobile.",
    category: "Gaming", price: 3999, stock: 40, sold: 130,
    images: pick(AUDIO, 0),
  },
  {
    title: "SteelSeries Arctis Nova 7 Wireless Gaming Headset",
    about: "38-hour battery life. 2.4GHz lossless wireless + Bluetooth — connect to PC and phone simultaneously. ChatMix dial lets you balance game audio and chat in real-time. Retractable ClearCast Gen 2 noise-cancelling mic. 360° Spatial Audio with Sonar software. Premium steel-reinforced headband.",
    category: "Gaming", price: 17999, stock: 15, sold: 35,
    images: pick(AUDIO, 2),
  },
  {
    title: "WD Black SN850X NVMe SSD 2TB (M.2 2280, PCIe Gen4)",
    about: "Sequential read speeds up to 7300 MB/s and write speeds up to 6600 MB/s — among the fastest consumer SSDs available. Game Mode 2.0 firmware speeds up load times for your specific installed games. Compatible with PlayStation 5. 5-year limited warranty.",
    category: "Gaming", price: 14999, stock: 20, sold: 48,
    images: pick(GADGET, 4),
  },
  {
    title: "Elgato Stream Deck MK.2 — 15 Customizable LCD Keys",
    about: "15 LCD keys trigger actions in streaming, editing, and productivity apps at the press of a button. Drag-and-drop icons in the Stream Deck app. Stack actions with multi-actions. Controls OBS, Twitch, YouTube, Spotify, Adobe, and more. USB-C. Removable Faceplate for customisation.",
    category: "Gaming", price: 12999, stock: 14, sold: 28,
    images: pick(GADGET, 2),
  },

  // ── Toys & Games ─────────────────────────────────────────
  {
    title: "LEGO Technic Bugatti Chiron (42083) — 3,599 Pieces",
    about: "Officially licensed Bugatti Chiron replica with an opening W16 engine with 8 pistons, working steering, and a gearbox with 8-speed automatic transmission. Features all-wheel drive, number plate, and roof scoop. For ages 16+. Display model with included stand.",
    category: "Toys & Games", price: 29999, stock: 5, sold: 8,
    images: pick(TOYS, 0),
  },
  {
    title: "Rubik's Cube 3×3 Speed Cube (Original, Matte Stickers)",
    about: "The iconic 3×3 puzzle that started it all. Smooth, fast-turning mechanism straight out of the box. Matte surface stickers are fade-resistant and prevent glare. 43 quintillion possible configurations. For ages 8+. Also available in keychain and mini editions.",
    category: "Toys & Games", price: 499, stock: 200, sold: 850,
    images: pick(TOYS, 2),
  },
  {
    title: "Nerf Elite 2.0 Commander RD-6 Blaster",
    about: "Fires darts up to 27 metres. Rotating 6-dart drum and pump-action priming. Accessory rail and two tactical rail attachments for customising your blaster. Includes 12 Elite darts. Suitable for ages 8 and over. Great for backyard games and skirmishes.",
    category: "Toys & Games", price: 1499, stock: 60, sold: 220,
    images: pick(TOYS, 4),
  },
  {
    title: "Funskool Monopoly Classic Board Game",
    about: "The classic property-trading game where players buy, sell, and build on iconic properties, hoping to drive their opponents to bankruptcy. Includes 8 tokens, property deeds, houses, hotels, Community Chest and Chance cards, and play money. For 2–8 players, ages 8+.",
    category: "Toys & Games", price: 899, stock: 80, sold: 380,
    images: pick(TOYS, 2),
  },
  {
    title: "Hot Wheels 20-Car Gift Pack — Assorted Vehicles",
    about: "20 die-cast 1:64 scale vehicles with authentic Hot Wheels styling and details. Includes cars, trucks, and fantasy vehicles — assortment varies. Ages 3+. Compatible with all Hot Wheels track sets. Collector-friendly packaging. Great birthday or festival gift for young car enthusiasts.",
    category: "Toys & Games", price: 1299, stock: 45, sold: 195,
    images: pick(TOYS, 0),
  },
];

// ── Seed function (no deleteMany — appends to existing) ────────────────────
const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Connected to MongoDB");

    const before = await Product.countDocuments();
    console.log(`📦 Products before seeding: ${before}`);

    const created = await Product.insertMany(newProducts);
    console.log(`\n✨ Inserted ${created.length} new products:\n`);

    const categories = [...new Set(newProducts.map((p) => p.category))];
    for (const cat of categories) {
      const items = newProducts.filter((p) => p.category === cat);
      const imgs  = items.reduce((s, p) => s + p.images.length, 0);
      console.log(`   📂 ${cat.padEnd(25)} ${String(items.length).padStart(3)} products  |  ${imgs} images`);
    }

    const after = await Product.countDocuments();
    console.log(`\n📦 Total products in DB: ${after}`);
    console.log("🎉 Done!");
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected");
  }
};

seed();
