import type { NirghosErp } from "./types";

/** Initial copy of the Nirghos ERP product pages. After first save in the admin, the stored version is used. */
export const nirghosErps: NirghosErp[] = [
  {
    "id": "nrg-footwear-erp",
    "slug": "footwear-erp",
    "name": "Footwear ERP",
    "short": "Footwear",
    "icon": "Footprints",
    "tagline": "Size-wise stock, barcode and billing built for shoe retail.",
    "keyword": "Footwear ERP Software",
    "image": "/retail/footwear.webp",
    "imageAlt": "Footwear store with size-wise shoe displays",
    "intro": "Footwear stock is never just “one product”. Every style comes in multiple sizes and colours, and one missing size loses a sale. NIRGHOS tracks every size-colour combination across every store.",
    "problems": [
      "Size and colour variants make stock counting slow and error-prone",
      "Fast-moving sizes run out while slow sizes pile up",
      "Seasonal ranges and old stock are hard to track",
      "Transfers between stores are managed on paper or WhatsApp"
    ],
    "solutions": [
      "Style → size → colour matrix with one barcode per variant",
      "Live size-wise stock for every store and godown",
      "Purchase orders and goods receipt with automatic label printing",
      "Stock transfers between stores with an audit trail"
    ],
    "features": [
      "Size / colour variant matrix",
      "Barcode label printing",
      "Fast GST POS billing",
      "Purchase & supplier management",
      "Multi-store stock transfer",
      "Sales & stock reports"
    ],
    "faqs": [
      {
        "question": "Can I manage sizes and colours of one style together?",
        "answer": "Yes. A style is created once and its size and colour variants are managed under it, each with its own barcode and stock."
      },
      {
        "question": "Does it work for a chain with many shops?",
        "answer": "Yes. Stock, sales and reports can be viewed per store or across all stores from one login."
      }
    ],
    "seoTitle": "Footwear ERP Software for Shoe Stores & Chains | NIRGHOS",
    "seoDesc": "Size-wise stock, barcode labels, purchase and billing for footwear shops and chains. See how NIRGHOS footwear ERP helps. Book a free demo.",
    "status": "Live",
    "published": true
  },
  {
    "id": "nrg-garments-erp",
    "slug": "garments-erp",
    "name": "Garments ERP",
    "short": "Garments",
    "icon": "Shirt",
    "tagline": "Style, size and colour variants — under control in every store.",
    "keyword": "Garment ERP Software",
    "image": "/retail/garments.webp",
    "imageAlt": "Garment store with clothing racks and mannequins",
    "intro": "Garment retail lives on variants and seasons. NIRGHOS gives you clean style-level and variant-level stock, quick billing and clear visibility on what is selling.",
    "problems": [
      "Hundreds of style-size-colour combinations",
      "Discounts and offers change every season",
      "Unsold stock is noticed too late",
      "Different shops show different stock"
    ],
    "solutions": [
      "Style master with size/colour variants",
      "Scheme and discount handling at billing",
      "Ageing and best-seller reports",
      "One central stock view across stores"
    ],
    "features": [
      "Variant management",
      "Barcode & label printing",
      "Discount / offer handling",
      "Returns & exchanges",
      "Customer records & loyalty",
      "Multi-store reports"
    ],
    "faqs": [
      {
        "question": "Can I handle returns and exchanges?",
        "answer": "Yes. Sales returns and exchanges are handled at the billing counter and stock updates automatically."
      },
      {
        "question": "Can I see which styles sell fastest?",
        "answer": "Yes. Sales reports show item-wise and category-wise movement so you can plan purchases."
      }
    ],
    "seoTitle": "Garment ERP Software for Clothing Stores | NIRGHOS",
    "seoDesc": "Manage size, colour and style variants, billing and multi-store stock for garment retail with NIRGHOS. Book a free demo.",
    "status": "Live",
    "published": true
  },
  {
    "id": "nrg-grocery-erp",
    "slug": "grocery-erp",
    "name": "Grocery ERP",
    "short": "Grocery",
    "icon": "ShoppingBasket",
    "tagline": "Batch, expiry and weight-based billing for busy counters.",
    "keyword": "Grocery Store Management Software",
    "image": "/retail/grocery.webp",
    "imageAlt": "Grocery store aisles with packaged goods",
    "intro": "Grocery runs on speed and freshness. NIRGHOS keeps billing fast, tracks batches and expiry, and warns you before stock turns into loss.",
    "problems": [
      "Expired or near-expiry stock causes direct loss",
      "Loose / weighed items slow down billing",
      "Thin margins leave no room for stock mistakes",
      "Reordering is done by memory"
    ],
    "solutions": [
      "Batch-wise stock with expiry dates",
      "Weight-based and unit-based item billing",
      "Low-stock alerts and reorder lists",
      "Supplier-wise purchase tracking"
    ],
    "features": [
      "Batch & expiry tracking",
      "Weighing-scale friendly billing",
      "Barcode scanning",
      "Low-stock alerts",
      "GST invoices",
      "Supplier ledger"
    ],
    "faqs": [
      {
        "question": "Does it track expiry dates?",
        "answer": "Yes. Items can be tracked batch-wise with expiry so near-expiry stock is visible early."
      },
      {
        "question": "Can I bill loose items by weight?",
        "answer": "Yes. Items can be sold by weight or by unit."
      }
    ],
    "seoTitle": "Grocery Store Management Software with Expiry Tracking | NIRGHOS",
    "seoDesc": "Batch, expiry, weight-based items and fast billing for grocery and supermarket stores. See NIRGHOS grocery ERP. Book a free demo.",
    "status": "Live",
    "published": true
  },
  {
    "id": "nrg-electronics-erp",
    "slug": "electronics-erp",
    "name": "Electronics ERP",
    "short": "Electronics",
    "icon": "Smartphone",
    "tagline": "Serial numbers, IMEI and warranty — tracked sale to service.",
    "keyword": "Electronics Shop ERP",
    "image": "/retail/electronics.webp",
    "imageAlt": "Electronics store with TVs, phones and appliances",
    "intro": "Electronics retail needs unit-level tracking. NIRGHOS records the serial number or IMEI at purchase and at sale, so warranty and returns are never a guessing game.",
    "problems": [
      "Serial / IMEI numbers are noted by hand",
      "Warranty claims are hard to verify",
      "High-value stock needs tight control",
      "Accessories and main products are managed separately"
    ],
    "solutions": [
      "Serial / IMEI captured on purchase and sale",
      "Warranty period linked to each sold unit",
      "Unit-level stock history",
      "Accessories and bundles in the same system"
    ],
    "features": [
      "Serial / IMEI tracking",
      "Warranty records",
      "GST invoicing",
      "Purchase & supplier tracking",
      "Customer history",
      "Stock & profit reports"
    ],
    "faqs": [
      {
        "question": "Can I find which customer bought a given IMEI?",
        "answer": "Yes. Because the serial/IMEI is recorded at sale, you can search by it and see the invoice and customer."
      },
      {
        "question": "Does it handle accessories too?",
        "answer": "Yes. Accessories can be tracked by quantity alongside serial-tracked products."
      }
    ],
    "seoTitle": "Electronics Shop ERP with Serial Number & Warranty | NIRGHOS",
    "seoDesc": "Serial number / IMEI tracking, warranty and stock management for electronics and mobile shops with NIRGHOS. Book a free demo.",
    "status": "Live",
    "published": true
  },
  {
    "id": "nrg-cosmetics-erp",
    "slug": "cosmetics-erp",
    "name": "Cosmetics ERP",
    "short": "Cosmetics",
    "icon": "Sparkles",
    "tagline": "Shades, volumes, batches and expiry — all in one place.",
    "keyword": "Cosmetics Inventory Software",
    "image": "/retail/cosmetics.webp",
    "imageAlt": "Beauty and cosmetics store shelves with boxed products",
    "intro": "Beauty retail combines many shades and pack sizes with strict expiry. NIRGHOS keeps your range organised and your shelves fresh.",
    "problems": [
      "Many shades and pack sizes per product",
      "Expiry and batch tracking is manual",
      "Offers and combos complicate billing",
      "Repeat customers are not recognised"
    ],
    "solutions": [
      "Shade and volume variants per product",
      "Batch and expiry tracking",
      "Combo and discount billing",
      "Customer records and purchase history"
    ],
    "features": [
      "Shade / size variants",
      "Batch & expiry tracking",
      "Barcode billing",
      "Discounts & combos",
      "Customer & loyalty records",
      "Reports"
    ],
    "faqs": [
      {
        "question": "Can I track expiry by batch?",
        "answer": "Yes. Stock is held batch-wise with expiry dates so you can sell older batches first."
      },
      {
        "question": "Does it support offers and combos?",
        "answer": "Yes. Discounts can be applied at item or bill level at the counter."
      }
    ],
    "seoTitle": "Cosmetics Inventory Software with Batch & Expiry | NIRGHOS",
    "seoDesc": "Shade, volume, batch and expiry management for cosmetics and beauty retail. See NIRGHOS cosmetics ERP. Book a free demo.",
    "status": "Live",
    "published": true
  },
  {
    "id": "nrg-other-retail-erp",
    "slug": "other-retail-erp",
    "name": "Other Retail ERP",
    "short": "Other Retail",
    "icon": "Store",
    "tagline": "Configurable for the way your shop actually works.",
    "keyword": "Retail Management Software",
    "image": "/retail/other-retail.webp",
    "imageAlt": "General retail store with gifts, stationery and toys",
    "intro": "Not in the five categories above? NIRGHOS is configurable. Tell us how your shop sells and we will show you how the system fits.",
    "problems": [
      "Standard software does not match your products",
      "Stock and billing live in separate tools",
      "No clear view of profit by item",
      "Growing to a second shop feels risky"
    ],
    "solutions": [
      "Flexible item master and categories",
      "Billing and stock in the same system",
      "Item-wise sales and profit reports",
      "Add stores without changing tools"
    ],
    "features": [
      "Flexible item master",
      "POS billing",
      "Inventory",
      "Purchase & sales",
      "Accounting & GST",
      "Multi-store"
    ],
    "faqs": [
      {
        "question": "My business is not listed. Can I still use NIRGHOS?",
        "answer": "Very likely. Book a demo and describe your products and workflow — we will tell you honestly whether it fits."
      }
    ],
    "seoTitle": "Retail ERP Software for Any Retail Shop | NIRGHOS",
    "seoDesc": "Configurable inventory, billing and reports for any kind of retail shop — stationery, hardware, gifts, pharmacy-adjacent and more. Book a demo.",
    "status": "Live",
    "published": true
  }
];
