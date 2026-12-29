import type { IconKey } from './icons';

export type ProductCategory =
  | 'Business Operations'
  | 'Industry Platforms'
  | 'Digital Platforms'
  | 'Food & Grocery'
  | 'Fintech'
  | 'E-commerce'
  | 'Transport'
  | 'Home Services'
  | 'Health'
  | 'Education'
  | 'Religious'
  | 'Lifestyle'
  | 'Business Tools'
  | 'Real Estate'
  | 'Travel'
  | 'Events'
  | 'Jobs';

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  icon: IconKey;
  tagline: string;
  features: string[];
  /** Working app name from the product brief, where it has one. */
  appName?: string;
  /** Target market for the app templates: Saudi, India or Both. */
  market?: string;
  /** Shown in the home page highlights. */
  popular?: boolean;
};

export const productCategories = [
  {
    key: 'Business Operations',
    label: 'Business Operations',
    blurb:
      'Core systems every growing company needs — sales, people, stock and vehicles, all talking to each other.',
  },
  {
    key: 'Industry Platforms',
    label: 'Industry Platforms',
    blurb:
      'Vertical systems built around how a specific industry actually operates — not a generic ERP bent into shape.',
  },
  {
    key: 'Digital Platforms',
    label: 'Digital Platforms',
    blurb:
      'Consumer-facing platforms with the apps, panels and payment plumbing already built.',
  },
  {
    key: 'Food & Grocery',
    label: 'Food & Grocery',
    blurb:
      'Ordering, delivery and subscription apps for restaurants, grocers and daily essentials.',
  },
  {
    key: 'Fintech',
    label: 'Fintech',
    blurb:
      'Money tools for shops and households — ledgers, invoicing, expenses and payments.',
  },
  {
    key: 'E-commerce',
    label: 'E-commerce',
    blurb:
      'Storefronts and marketplaces, from a single boutique to B2B wholesale.',
  },
  {
    key: 'Transport',
    label: 'Transport',
    blurb:
      'Ride-hailing, courier, fleet and school transport apps with live tracking.',
  },
  {
    key: 'Home Services',
    label: 'Home Services',
    blurb:
      'On-demand booking for cleaning, repairs, laundry and at-home beauty.',
  },
  {
    key: 'Health',
    label: 'Health',
    blurb:
      'Patient-facing booking and delivery apps plus the clinic systems behind them.',
  },
  {
    key: 'Education',
    label: 'Education',
    blurb:
      'Learning, coaching and school-communication apps for students and institutes.',
  },
  {
    key: 'Religious',
    label: 'Religious',
    blurb:
      'Prayer, Quran, Hajj and charity apps built for Muslim users.',
  },
  {
    key: 'Lifestyle',
    label: 'Lifestyle',
    blurb:
      'Everyday consumer apps that do not fit a single industry.',
  },
  {
    key: 'Business Tools',
    label: 'Business Tools',
    blurb:
      'Back-office apps for small businesses — HR, bookings, visitors and billing.',
  },
  {
    key: 'Real Estate',
    label: 'Real Estate',
    blurb:
      'Listing, rental and tenant apps for agents, landlords and seekers.',
  },
  {
    key: 'Travel',
    label: 'Travel',
    blurb:
      'Booking apps for hotels, chalets, tours and activities.',
  },
  {
    key: 'Events',
    label: 'Events',
    blurb:
      'Ticketing and venue booking for events, weddings and sports.',
  },
  {
    key: 'Jobs',
    label: 'Jobs',
    blurb:
      'Hiring platforms matching workers to employers.',
  },
] as const;

export const products: Product[] = [
  {
    slug: 'crm',
    name: 'CRM',
    category: 'Business Operations',
    icon: 'crm',
    tagline:
      'Track every lead from first enquiry to closed deal, and keep the full history of the customer afterwards.',
    features: [
      'Lead capture, assignment and sales pipeline',
      'Quotations, proforma invoices and follow-up reminders',
      'Customer 360 with call, email and visit history',
      'Sales dashboards, targets and forecasting',
    ],
  },
  {
    slug: 'hrms',
    name: 'HRMS',
    category: 'Business Operations',
    icon: 'hrms',
    tagline:
      'The complete employee lifecycle — from onboarding and attendance through to payroll and exit.',
    features: [
      'Attendance, shifts and biometric device integration',
      'Payroll with PF, ESI, professional tax and TDS',
      'Leave, expense and reimbursement workflows',
      'Employee self-service portal and mobile app',
    ],
  },
  {
    slug: 'pos-inventory',
    name: 'POS + Inventory',
    category: 'Business Operations',
    icon: 'pos',
    tagline:
      'Fast counter billing tied to live stock, so what you sell and what you hold never drift apart.',
    features: [
      'GST-compliant billing with barcode scanning',
      'Real-time stock across multiple outlets and stores',
      'Purchase orders, GRN and supplier ledgers',
      'Offline-capable terminals that sync when back online',
    ],
  },
  {
    slug: 'warehouse-management',
    name: 'Warehouse Management',
    category: 'Business Operations',
    icon: 'warehouse',
    tagline:
      'Know exactly what is in every bin, batch and rack — and get it out of the door accurately.',
    features: [
      'Bin, rack, batch and serial-number level tracking',
      'Barcode and QR driven pick, pack and dispatch',
      'Stock transfers, cycle counting and adjustments',
      'Integration with POS, e-commerce and accounting',
    ],
  },
  {
    slug: 'fleet-management',
    name: 'Fleet Management',
    category: 'Business Operations',
    icon: 'fleet',
    tagline: 'Every vehicle, driver, document and rupee of running cost in one place.',
    features: [
      'GPS tracking, live location and route history',
      'Fuel, mileage, tyre and driver duty logs',
      'Service schedules and document expiry alerts',
      'Trip costing, utilisation and profitability reports',
    ],
  },
  {
    slug: 'performance-management',
    name: 'Performance Management',
    category: 'Business Operations',
    icon: 'performance',
    tagline:
      'Goals, feedback and appraisals that close the loop — instead of a review spreadsheet nobody updates.',
    features: [
      'Goals and KPIs cascaded from company to team to individual',
      'Continuous feedback, check-ins and one-to-one notes',
      'Appraisal cycles with self, manager and peer review',
      'Ratings, calibration and increment or promotion workflows',
    ],
  },
  {
    slug: 'tender-management',
    name: 'Tender Management',
    category: 'Business Operations',
    icon: 'tender',
    tagline:
      'Every tender from notice to award, with the documents, deposits and deadlines in one place.',
    features: [
      'Tender registry with eligibility checks and bid/no-bid decisions',
      'Document checklists, EMD and bank guarantee tracking',
      'Costing, bid preparation and internal approval workflow',
      'Submission deadlines, outcomes and win/loss analysis',
    ],
  },
  {
    slug: 'construction-erp',
    name: 'Construction ERP',
    category: 'Industry Platforms',
    icon: 'construction',
    tagline:
      'Built for contractors and developers who need to see cost against budget while the site is still moving.',
    features: [
      'Project budgeting, BOQ and estimation',
      'Material indent, procurement and site-wise stock',
      'Labour, subcontractor and machinery costing',
      'Progress billing, RA bills and retention tracking',
    ],
  },
  {
    slug: 'building-tenant-management',
    name: 'Building & Tenant Management',
    category: 'Industry Platforms',
    icon: 'building',
    tagline: 'For property owners and facility teams managing multiple units, leases and tenants.',
    features: [
      'Unit, lease, tenant and deposit records',
      'Automated rent invoicing, dues and reminders',
      'Maintenance requests and vendor dispatch',
      'Owner statements and occupancy reporting',
    ],
  },
  {
    slug: 'school-erp',
    name: 'School ERP',
    category: 'Industry Platforms',
    icon: 'school',
    tagline: 'One system for the academic office, the accounts desk and the parent on their phone.',
    features: [
      'Admissions, student records and daily attendance',
      'Fee structures, online collection and receipts',
      'Timetable, examinations and report cards',
      'Parent, student and teacher mobile access',
    ],
  },
  {
    slug: 'hospital-management',
    name: 'Hospital Management',
    category: 'Industry Platforms',
    icon: 'hospital',
    tagline: 'Front desk to discharge summary, with pharmacy, lab and billing joined up.',
    features: [
      'OPD and IPD registration and appointments',
      'Doctor scheduling, EMR and e-prescriptions',
      'Pharmacy, laboratory and radiology modules',
      'Billing, insurance claims and discharge summaries',
    ],
  },
  {
    slug: 'restaurant-management',
    name: 'Restaurant Management',
    category: 'Industry Platforms',
    icon: 'restaurant',
    tagline: 'Orders, kitchen and cash — across dine-in, takeaway and delivery at once.',
    features: [
      'Dine-in, takeaway and delivery order capture',
      'KOT routing to kitchen display screens',
      'Table plans, menu engineering and recipe costing',
      'Daily sales, wastage and shift-close reports',
    ],
  },
  {
    slug: 'dental-lab-management',
    name: 'Complete Dental Lab Management',
    category: 'Industry Platforms',
    icon: 'dental',
    tagline:
      'Every case from impression to delivery — tracked across technicians, stages and due dates.',
    features: [
      'Case entry with prescriptions, clinic and doctor records',
      'Stage-wise workflow across technicians and departments',
      'Due-date scheduling, tray tracking and delivery dispatch',
      'Material consumption, invoicing and outstanding statements',
    ],
  },
  {
    slug: 'his-management',
    name: 'HIS Management',
    category: 'Industry Platforms',
    icon: 'his',
    tagline:
      'The information backbone across facilities — one patient record, unified orders and reporting.',
    features: [
      'Unified patient master index across departments and units',
      'Clinical orders, results routing and department workflows',
      'Role-based access, audit trails and consent records',
      'Occupancy, revenue and clinical outcome analytics',
    ],
  },
  {
    slug: 'multi-vendor-delivery',
    name: 'Multi-Vendor Delivery Platform',
    category: 'Digital Platforms',
    icon: 'delivery',
    tagline:
      'A complete marketplace — customer app, vendor panel, rider app and the settlement engine behind them.',
    features: [
      'Customer app, vendor dashboard and delivery rider app',
      'Commission, payout and settlement engine',
      'Live order tracking and automatic dispatch logic',
      'Promotions, coupons, wallets and ratings',
    ],
  },
  {
    slug: 'learning-management',
    name: 'Learning Management System',
    category: 'Digital Platforms',
    icon: 'lms',
    tagline: 'Publish courses, run cohorts, and prove that people actually completed them.',
    features: [
      'Course authoring with video, documents and live sessions',
      'Quizzes, assignments and auto-issued certificates',
      'Batches, cohorts and progress tracking',
      'Payment gateway and subscription plans for paid courses',
    ],
  },
  {
    slug: 'matrimonial-platform',
    name: 'Matrimonial Platform',
    category: 'Digital Platforms',
    icon: 'matrimony',
    tagline: 'Verified profiles, sensible matching and privacy controls people are willing to trust.',
    features: [
      'Guided profile creation with document verification',
      'Preference-based match suggestions and search',
      'Secure chat, interest and shortlist management',
      'Subscription plans, privacy and visibility controls',
    ],
  },
  {
    slug: 'restaurant-ordering-app',
    name: 'Restaurant Ordering App',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Sufra',
    market: 'Both',
    popular: true,
    tagline:
      'Sufra lets diners order food from local restaurants for delivery, pickup or dine-in (QR at table), and gives restaurants a low-commission alternative to the big aggregators plus a free branded ordering channel.',
    features: [
      'Low transparent commission',
      'Price-parity badge',
      'Dine-in + delivery + pickup in one app',
      'Restaurant-owned CRM',
      'Group ordering',
      'AI search',
    ],
  },
  {
    slug: 'quick-grocery-delivery-10-min',
    name: 'Quick Grocery Delivery (10-min)',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Jhatpat',
    market: 'India',
    popular: true,
    tagline:
      'Jhatpat delivers everyday groceries, fresh produce, dairy, snacks and household items from neighbourhood dark stores to urban households, with a target delivery window of 10–20 minutes and a scheduled-slot option for planned baskets.',
    features: [
      'Honest fees',
      'Planned baskets with live substitution',
      'Kirana-franchise stores',
      'AI demand forecasting to cut wastage',
      'Vernacular voice search',
      'Safe-ride mode (ETA promise is a target, not a guarantee, with no penalty on rider)',
    ],
  },
  {
    slug: 'bakery-and-sweets-shop',
    name: 'Bakery & Sweets Shop',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Hilwa',
    market: 'Both',
    tagline:
      'Hilwa is an ordering app and white-label storefront for bakeries, patisseries and traditional sweet shops (Indian mithai, Saudi/Levantine kunafa, baklava, maamoul, Arabic sweets).',
    features: [
      'Shop-side capacity and lead-time engine',
      'Custom cake builder with deposit',
      'Production sheet',
      'Occasion reminders',
      'White-label store per shop',
      'KSA + India festival calendars',
    ],
  },
  {
    slug: 'water-can-bottle-delivery',
    name: 'Water Can / Bottle Delivery',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Aabi',
    market: 'Both',
    tagline:
      'Aabi digitises the recurring purchase of drinking water: 19/20-litre refill cans (India), 5/10/19-litre jugs and 200–330 ml bottle cartons (KSA), and dispenser sales.',
    features: [
      'Multi-supplier marketplace with subscriptions',
      'Can-return deposit ledger',
      'Route-optimised driver app',
      'Smart refill prediction',
      'Business accounts with consolidated invoicing',
      'Quality certificate transparency',
    ],
  },
  {
    slug: 'meal-subscription-tiffin',
    name: 'Meal Subscription / Tiffin',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Wajbati',
    market: 'Both',
    tagline:
      'Wajbati lets students, bachelors, working professionals and fitness-focused customers subscribe to weekly or monthly meal plans (lunch, dinner, breakfast, or full-day) from home kitchens, tiffin services and healthy-meal kitchens.',
    features: [
      'Multi-kitchen marketplace on a subscription engine',
      'Wallet with unused-meal credit',
      'Daily menu choice',
      'Returnable tiffin tracking',
      'Kitchen operating tools (headcount, production, routes)',
      'Corporate and hostel plans',
    ],
  },
  {
    slug: 'dates-and-coffee-store',
    name: 'Dates & Coffee Store',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Rutab',
    market: 'Saudi',
    tagline:
      'Rutab (رُطب) is a Saudi-first online store and light marketplace for premium dates (Ajwa, Sukkari, Khalas, Safawi, Medjool, Barhi, Rutab), Saudi/Arabic coffee (Qahwa, Khawlani, Hail, specialty beans), cardamom, saffron, honey and gift boxes.',
    features: [
      'Farm-to-box traceability',
      'Gift-box builder with multi-recipient shipping',
      'Corporate quotation workflow',
      'Specialty coffee subscriptions',
      'Ramadan/Eid/Hajj/National Day campaign engine',
      'Visitor shipping',
    ],
  },
  {
    slug: 'butcher-meat-delivery',
    name: 'Butcher / Meat Delivery',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Qassab',
    market: 'Both',
    tagline:
      'Qassab delivers fresh chicken, mutton/lamb, beef/camel (KSA), goat, fish and seafood, and marinated/ready-to-cook products from verified butcher shops and processing partners.',
    features: [
      'Verified local butchers on one platform',
      'Cut/cleaning instructions as structured options',
      'Final-weight billing with tolerance',
      'Halal + slaughter-date traceability',
      'Cold-chain proof',
      'Eid sacrifice booking',
    ],
  },
  {
    slug: 'fruit-and-vegetable-delivery',
    name: 'Fruit & Vegetable Delivery',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Khudar',
    market: 'Both',
    tagline:
      'Khudar delivers farm-fresh fruit and vegetables on a daily fresh list with weight-based pricing and morning delivery slots.',
    features: [
      'Transparent day-rate',
      'Farm-direct provenance',
      'Packed-weight billing with free replacement',
      'Standing baskets',
      'Morning slots',
      'B2B channel with credit',
    ],
  },
  {
    slug: 'home-chef-marketplace',
    name: 'Home Chef Marketplace',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Tabkha',
    market: 'Both',
    tagline:
      'Tabkha connects customers with home cooks, productive families (الأسر المنتجة) and small food entrepreneurs who sell authentic home-cooked meals, traditional dishes, desserts, pickles and festive specialities.',
    features: [
      'Compliance-first onboarding for home chefs',
      'Daily limited menus with cut-off',
      'Event pre-orders',
      'Chef earnings dashboard with weekly payouts',
      'Hygiene and kitchen-verification badges',
      'Regional cuisine discovery',
    ],
  },
  {
    slug: 'food-truck-locator',
    name: 'Food Truck Locator',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Jawla',
    market: 'Saudi',
    tagline:
      'Jawla (جولة, "round / tour") is a live map of food trucks, carts and pop-up kitchens in Saudi Arabia.',
    features: [
      'Owner-controlled live location with schedule',
      'Permit verification badge',
      'Queue/wait time',
      'Pre-order pickup',
      'Event line-ups for Saudi Seasons',
    ],
  },
  {
    slug: 'milk-and-dairy-subscription',
    name: 'Milk & Dairy Subscription',
    category: 'Food & Grocery',
    icon: 'restaurant',
    appName: 'Subah',
    market: 'India',
    tagline:
      'Subah delivers fresh milk and dairy (toned, full-cream, cow, buffalo, A2, curd, paneer, ghee, butter, eggs, bread) to households every morning before 7 am, on a daily delivery calendar managed from the phone.',
    features: [
      'Multi-dairy marketplace on one calendar',
      'Price lock',
      'Route-optimised delivery sheets for dairies',
      'Bottle-return tracking',
      'Society mode',
      'Vernacular and senior-friendly UI',
    ],
  },
  {
    slug: 'expense-tracker',
    name: 'Expense Tracker',
    category: 'Fintech',
    icon: 'wallet',
    appName: 'Hisab',
    market: 'Both',
    popular: true,
    tagline:
      'Hisab is an offline-first personal expense and budget tracker for individuals in Saudi Arabia and India.',
    features: [
      'Offline-first privacy',
      'Region-aware automation',
      'Arabic + Indic UI with Hijri/Ramadan/Zakat support',
      'Multi-currency for expats and remittance',
      'Receipt scan and voice entry',
      'Shared household mode',
    ],
  },
  {
    slug: 'bill-split-and-group-expenses',
    name: 'Bill Split & Group Expenses',
    category: 'Fintech',
    icon: 'wallet',
    appName: 'Qisma',
    market: 'Both',
    tagline:
      'Qisma lets friends, roommates, colleagues and families record shared expenses, see who owes whom, and settle up with the fewest possible transfers.',
    features: [
      'No daily limits on the free tier',
      'UPI + KSA settle-up deep links',
      'VAT/GST-aware itemised splitting with receipt OCR',
      'WhatsApp nudges',
      'Trip mode with offline FX',
      'Arabic/Hindi first',
    ],
  },
  {
    slug: 'digital-khata-shop-ledger',
    name: 'Digital Khata / Shop Ledger',
    category: 'Fintech',
    icon: 'wallet',
    appName: 'Bahi',
    market: 'India',
    tagline:
      'Bahi replaces the paper "udhaar" notebook of India\'s ~12 million kirana, medical, hardware, mobile and general stores with a phone-first digital ledger: record credit given (udhaar) and payments received (jama), see every customer\'s balance, and send polite SMS/WhatsApp reminders with a UPI pay link.',
    features: [
      'Distraction-free ledger (no forced lending)',
      'Voice entry',
      'Customer self-service link with dispute button',
      'Interest & due-date rules',
      'One-tap WhatsApp statement',
      'Transparent SMS pricing',
    ],
  },
  {
    slug: 'invoice-and-quote-generator',
    name: 'Invoice & Quote Generator',
    category: 'Fintech',
    icon: 'wallet',
    appName: 'Raseed',
    market: 'Both',
    tagline:
      'Raseed is a quote-to-cash tool for freelancers, consultants, agencies and small businesses: create professional quotations and tax invoices in Arabic/English/Hindi, send them by WhatsApp/email with a payment link, track payments and ageing, and stay compliant with ZATCA Phase 2 (Fatoora) in Saudi Arabia and GST e-invoicing (IRN) in India.',
    features: [
      'One tool that is both ZATCA and GST/IRN compliant',
      'Arabic/English/Hindi bilingual invoices',
      'WhatsApp-native sending and payment links on Mada/Apple Pay/UPI',
      'Quote approval portal with e-signature',
      'AI drafting',
      'Accountant-ready exports at a freelancer price',
    ],
  },
  {
    slug: 'gold-savings-app',
    name: 'Gold Savings App',
    category: 'Fintech',
    icon: 'wallet',
    appName: 'Dhahabi',
    market: 'Both',
    tagline:
      'Dhahabi lets everyday savers buy small amounts of gold (from SAR 10 / ₹10), set up daily/weekly/monthly savings plans, watch the live gold price with alerts, and redeem as jewellery, coins/bars, or cash through licensed partners.',
    features: [
      'The same product serving both corridors',
      'Jeweller redemption network',
      'Gold gifting and goal-based "family vaults"',
      'Published spread',
      'Shariah and custody transparency',
      'KSA→India family gift flows (v3)',
    ],
  },
  {
    slug: 'remittance-rate-comparator',
    name: 'Remittance Rate Comparator',
    category: 'Fintech',
    icon: 'wallet',
    appName: 'Sarf',
    market: 'Both',
    tagline:
      'Over 2.5 million Indian expatriates work in Saudi Arabia and remit billions of dollars home each year.',
    features: [
      'The only comparator centred on the KSA→India corridor with local exchange houses and wallets',
      '"amount received" truth rather than headline rate',
      'WhatsApp rate alerts in the sender\'s language',
      'Payday reminders (monthly transfer nudge)',
      'Independent methodology page',
    ],
  },
  {
    slug: 'rent-payment-and-reminders',
    name: 'Rent Payment & Reminders',
    category: 'Fintech',
    icon: 'wallet',
    appName: 'Ijari',
    market: 'Both',
    tagline:
      'Ijari helps tenants pay rent on time and gives landlords (especially individual owners of 1–20 units) a clean schedule, reminders, receipts and a ledger.',
    features: [
      'Both-sides rent ledger with reminders in tenant\'s and landlord\'s language',
      'Ejar-aware (KSA) and HRA/TDS-aware (India)',
      'Split rent',
      'Post-dated cheque tracker',
      'Landlord multi-property view',
      'Transparent fee',
    ],
  },
  {
    slug: 'loan-emi-calculator-and-tracker',
    name: 'Loan EMI Calculator & Tracker',
    category: 'Fintech',
    icon: 'wallet',
    appName: 'Kist',
    market: 'India',
    tagline:
      'Kist is an offline-first EMI calculator and loan tracker for Indian borrowers.',
    features: [
      'Offline-first and no login',
      'True-cost of no-cost EMI',
      'Floating-rate and repo-rate what-ifs',
      'Multi-loan debt-payoff planner',
      'Regional language voice help',
      'Clean and disclosed lead flow',
    ],
  },
  {
    slug: 'chit-fund-committee-manager',
    name: 'Chit Fund / Committee Manager',
    category: 'Fintech',
    icon: 'wallet',
    appName: 'ChitBook',
    market: 'India',
    tagline:
      'Chit funds (also kameti, BC, committee, kuri, chitty) are one of India\'s oldest community savings-and-credit systems: a group of subscribers pays a fixed monthly instalment; each month one subscriber receives the pot (by auction, lottery or fixed rotation).',
    features: [
      'Affordable SaaS for small foremen',
      'Member-facing app and UPI',
      'Verifiable live auction/draw',
      'Kameti mode for informal groups',
      'State-wise rule packs',
      'Tamper-evident audit',
    ],
  },
  {
    slug: 'zakat-and-charity-calculator',
    name: 'Zakat & Charity Calculator',
    category: 'Fintech',
    icon: 'wallet',
    appName: 'Zakati',
    market: 'Saudi',
    tagline:
      'Zakati helps Muslims in Saudi Arabia work out how much Zakat they owe, when it is due, and where to give it.',
    features: [
      'Saudi-specific (SAR, Tadawul, GOSI savings, National Day/Ramadan timing)',
      'Hijri-accurate hawl with Umm al-Qura',
      'Offline and private by design',
      'Madhhab-aware with cited sources',
      'Licensed-charity referral only',
      'Giving history',
    ],
  },
  {
    slug: 'abaya-and-modest-fashion-store',
    name: 'Abaya & Modest Fashion Store',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Abayati',
    market: 'Saudi',
    tagline:
      'Abayati is a mobile-first online store for abayas, kaftans, jalabiyas, prayer sets, hijabs/shaylas, niqabs and modest everyday wear for women and girls in Saudi Arabia.',
    features: [
      'Modest-fashion-only curation',
      'Made-to-measure with measurement guide',
      'Umrah/Eid/Ramadan capsule collections',
      'Arabic-first with WhatsApp updates',
      'Pay-later',
      'Designer marketplace for local boutiques',
    ],
  },
  {
    slug: 'ethnic-wear-store-sarees-kurtas',
    name: 'Ethnic Wear Store (Sarees/Kurtas)',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Vastra',
    market: 'India',
    tagline:
      'Vastra is a mobile-first online store for Indian ethnic wear: sarees (Banarasi, Kanjeevaram, Chanderi, Patola, Bandhani, Paithani, Pochampally, cotton and handloom), kurtas and kurta sets, salwar suits, anarkalis, lehengas, dupattas, blouses, men\'s kurtas/sherwanis and kids\' ethnic wear.',
    features: [
      'Authenticity-first',
      'Stitching services',
      'Honest colour/fabric photography',
      'Regional-language browse',
      'Risk-aware COD',
      'Festive/wedding planner',
    ],
  },
  {
    slug: 'perfume-and-oud-store',
    name: 'Perfume & Oud Store',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Ateer',
    market: 'Saudi',
    tagline:
      'Ateer is a branded online store and mobile app for fragrance buyers in Saudi Arabia, covering oriental perfumes (attar, oud oil, dehn al oud), Western designer fragrances, bakhoor/mabkhara and home scents.',
    features: [
      'Scent-profile discovery in Arabic and English',
      'Sample sets with credit toward the full bottle',
      'Gift-first checkout',
      'Authenticity batch verification',
      'Layering recommendations',
      'Flammable-goods-aware shipping',
    ],
  },
  {
    slug: 'electronics-and-mobile-store',
    name: 'Electronics & Mobile Store',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Tekra',
    market: 'Both',
    tagline:
      'Tekra is a specification-led online store for smartphones, laptops, tablets, wearables, TVs, audio, gaming and accessories.',
    features: [
      'True-cost comparison (price + EMI interest + warranty)',
      'IMEI-based warranty wallet',
      'Authorised-only sellers',
      'Unified trade-in',
      'AI buying advisor',
      'AR/EN/HI',
    ],
  },
  {
    slug: 'second-hand-marketplace',
    name: 'Second-hand Marketplace',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Dealo',
    market: 'Both',
    tagline:
      'Dealo is a peer-to-peer classifieds and resale app where people list pre-owned items in under a minute, chat with nearby buyers, and meet or ship with confidence.',
    features: [
      'Verified identities',
      'Escrow safe-payment with shipping',
      'AI listing and pricing',
      'Scam-detection',
      'Meet-up safety features',
      'Regional languages',
    ],
  },
  {
    slug: 'social-reselling-app',
    name: 'Social Reselling App',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Bazario',
    market: 'India',
    tagline:
      'Bazario lets home-based resellers — largely women and first-time earners in Tier-2/3 India — share product catalogues on WhatsApp, Facebook and Instagram, set their own margin, and earn without holding stock or investing capital.',
    features: [
      'Voice-first regional onboarding',
      'Reseller income tracker with goals',
      'Supplier quality scoring',
      'RTO risk scoring on COD',
      'Reseller-owned customer CRM',
      'Transparent margin and payout view',
    ],
  },
  {
    slug: 'store-builder-for-smes',
    name: 'Store Builder for SMEs',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Matjari',
    market: 'Both',
    popular: true,
    tagline:
      'Matjari lets a small shop owner open a professional online store in under 30 minutes without code: choose a theme, upload products (or import from Instagram/Excel/WhatsApp catalogue), connect payments and a delivery partner, and go live on a branded subdomain or custom domain with Arabic/English (KSA) or English/Hindi/regional (India) storefronts.',
    features: [
      'One platform for KSA and India with native ZATCA/GST',
      'Arabic + Indic storefront quality',
      'Local payments/couriers preconfigured',
      'WhatsApp-first workflows',
      'Simple SAR/INR pricing',
      'POS bridge',
    ],
  },
  {
    slug: 'pharmacy-and-beauty-store',
    name: 'Pharmacy & Beauty Store',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Aafiya',
    market: 'Both',
    tagline:
      'Aafiya is an online pharmacy and beauty store: OTC medicines, supplements, baby care, personal care, skincare, make-up and hair care in one cart, plus prescription medicines through a licensed pharmacist-verified flow.',
    features: [
      'One cart for pharmacy + beauty',
      'Licensed pharmacist-verified Rx flow with OCR',
      'Partner-pharmacy inventory network',
      'Refill automation for chronic care',
      'Shade finder',
      'Local-language support',
    ],
  },
  {
    slug: 'kids-and-toys-store',
    name: 'Kids & Toys Store',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Kiddoo',
    market: 'Both',
    tagline:
      'Kiddoo is an online store for toys, learning products, baby gear, kids\' fashion and nursery items, designed around the parent\'s real question: "what is right for my child\'s age, and is it safe?" Every product is tagged with age range, developmental skills and safety certification.',
    features: [
      'Child-profile-driven discovery (age, interests, development stage)',
      'Registry usable from WhatsApp links',
      'Certified-safety badges',
      'Birthday reminder engine',
      'Local-language simplicity for grandparents',
    ],
  },
  {
    slug: 'furniture-and-home-decor',
    name: 'Furniture & Home Decor',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Daar',
    market: 'Both',
    tagline:
      'Daar is an online furniture and home-decor store whose core promise is "see it in your room before you buy it": augmented-reality preview of sofas, beds, tables, rugs and lighting at true scale on a phone, a 3D/360 viewer, a room-planner, and fabric/finish swatch ordering.',
    features: [
      'AR + dimension checks (door/lift fit warnings)',
      'Installation-included checkout',
      'Made-to-measure workflow',
      'Arabic and Indian home-style collections (majlis, floor seating, festive)',
      '3D asset service for sellers',
      'Financing and delivery window transparency',
    ],
  },
  {
    slug: 'b2b-wholesale-ordering',
    name: 'B2B Wholesale Ordering',
    category: 'E-commerce',
    icon: 'cart',
    appName: 'Jumla',
    market: 'Both',
    tagline:
      'Jumla digitises wholesale buying for retailers (groceries/baqalas, kirana stores, pharmacies, cafés, mobile and apparel shops) and wholesalers/distributors/manufacturers in KSA and India.',
    features: [
      'Distributor-first tools (price lists per customer, rep app, route planning, collections)',
      'Credit scoring with shared ledger',
      'B2B e-invoicing built in',
      'Trade schemes engine',
      'Standing orders and reorder intelligence',
      'Bilingual Arabic/Hindi UX for small retailers',
    ],
  },
  {
    slug: 'taxi-booking-app',
    name: 'Taxi Booking App',
    category: 'Transport',
    icon: 'delivery',
    appName: 'Safar',
    market: 'Both',
    popular: true,
    tagline:
      'Safar is a ride-hailing platform connecting riders with licensed taxi and private-car drivers for on-demand, scheduled, airport, rental and (in India) outstation rides.',
    features: [
      'Driver-fair pricing (commission cap or subscription)',
      'Upfront fares with surge cap and explanation',
      'Safety-first features',
      'Hyper-local payment and language support',
      'Pilgrim/airport specialisation in KSA',
      'ONDC-compatible in India (v3)',
    ],
  },
  {
    slug: 'bike-taxi-app',
    name: 'Bike Taxi App',
    category: 'Transport',
    icon: 'delivery',
    appName: 'Raftar',
    market: 'India',
    tagline:
      'Raftar is a two-wheeler ride-hailing app for fast, low-cost rides in Indian cities where traffic makes bikes the quickest and cheapest way to cover 2–15 km: first/last-mile to metro and bus stations, office commutes, and short intra-city trips.',
    features: [
      'Compliance-first design (state flags, permit/insurance checks)',
      'Verified helmet and safety tooling',
      'Subscription-first captain economics',
      'Transit-hub integration and ride packs',
      'EV bike programme',
      'Regional-language captain training',
    ],
  },
  {
    slug: 'parcel-and-courier-delivery',
    name: 'Parcel & Courier Delivery',
    category: 'Transport',
    icon: 'delivery',
    appName: 'Wasil',
    market: 'Both',
    tagline:
      'Wasil lets individuals and small shops book a courier pickup in minutes, send parcels within the city (on-demand, same-day, scheduled) or across cities (through integrated carrier partners), track them live and get proof of delivery.',
    features: [
      'One app for on-demand',
      'Same-day and inter-city (carrier-aggregated)',
      'T+1 COD remittance',
      'Free store plugins and API for small merchants',
      'Receiver self-service (reschedule, locker/pickup point)',
      'Transparent upfront pricing',
    ],
  },
  {
    slug: 'truck-mini-truck-booking',
    name: 'Truck / Mini-truck Booking',
    category: 'Transport',
    icon: 'delivery',
    appName: 'Shahin',
    market: 'Both',
    tagline:
      'Shahin is an on-demand and scheduled marketplace for hiring pickup trucks, mini-trucks, flatbeds and heavier trucks for house moves, shop deliveries, construction material and inter-city loads.',
    features: [
      'Household movers and business hauling in one app',
      'Instant price plus optional bids',
      'Helper add-on',
      'Empty-leg return matching',
      'Arabic-first UX with ZATCA invoicing',
      'Fleet-owner tools',
    ],
  },
  {
    slug: 'school-bus-tracker',
    name: 'School Bus Tracker',
    category: 'Transport',
    icon: 'delivery',
    appName: 'Rafeeq',
    market: 'Both',
    tagline:
      'Rafeeq gives parents live visibility of the school bus, automatic alerts when the bus is approaching or the child boards and alights, and gives schools and transport contractors a tool to plan routes, record attendance on the bus and handle changes (absence, route change, substitute bus).',
    features: [
      'Parent-first Arabic/Hindi experience',
      'Phone-GPS option for low-cost rollout',
      'Boarding scans with RFID/QR/face-free attendance',
      'Transport fee collection',
      'Contractor multi-school mode',
      'Safety log for school audits',
    ],
  },
  {
    slug: 'car-rental-app',
    name: 'Car Rental App',
    category: 'Transport',
    icon: 'delivery',
    appName: 'Sayyar',
    market: 'Saudi',
    tagline:
      'Sayyar is a car-rental marketplace for Saudi Arabia that lets residents and tourists compare cars from licensed rental companies, book daily/weekly/monthly rentals with a transparent price and deposit, and receive the car at the airport, branch or home.',
    features: [
      'Marketplace across many licensed companies',
      'One standard digital contract and inspection flow',
      'Deposit pre-authorisation handled by the platform',
      'Tourist-friendly flows',
      'Small-company fleet portal',
    ],
  },
  {
    slug: 'driver-hiring-personal-driver',
    name: 'Driver Hiring (Personal Driver)',
    category: 'Transport',
    icon: 'delivery',
    appName: 'Sawwaqi',
    market: 'Both',
    tagline:
      'Sawwaqi connects families and individuals with verified personal drivers: a few hours for an event or hospital visit, a full day for shopping or travel, or a monthly engagement for school runs and daily commutes.',
    features: [
      'Hourly and monthly in one app',
      'Escrow-protected monthly salary with attendance',
      'Replacement guarantee',
      'Live safety features (SOS, trip share, geo-fenced work hours)',
      'Language and preference matching (female passengers, elderly care, automatic/manual cars)',
    ],
  },
  {
    slug: 'car-pooling-for-offices',
    name: 'Car Pooling for Offices',
    category: 'Transport',
    icon: 'delivery',
    appName: 'Carpal',
    market: 'India',
    tagline:
      'Carpal matches office commuters who drive to work with colleagues and neighbours travelling on similar routes at similar times, so they share the ride and the running cost.',
    features: [
      'Verified-colleague trust model',
      'Cost-split that stays within non-commercial limits',
      'Smart detour/time-window matching',
      'Campus gate/parking integration',
      'ESG dashboard',
      'Transparent safety features and regional languages',
    ],
  },
  {
    slug: 'parking-finder-and-booking',
    name: 'Parking Finder & Booking',
    category: 'Transport',
    icon: 'delivery',
    appName: 'Mawqifi',
    market: 'Both',
    tagline:
      'Mawqifi helps drivers find nearby parking, see price and live availability, pre-book a bay for an hour, a day or a month, and pay in the app — entering and exiting by QR, plate recognition or FASTag.',
    features: [
      'One app for pre-book',
      'Street and lot parking',
      'Plate/FASTag/QR access control integration',
      'Peer parking rental for residents',
      'Operator revenue tools (dynamic pricing)',
      'Event parking bundles',
    ],
  },
  {
    slug: 'home-cleaning-booking',
    name: 'Home Cleaning Booking',
    category: 'Home Services',
    icon: 'tools',
    appName: 'Nadheef',
    market: 'Both',
    popular: true,
    tagline:
      'Nadheef lets households book trained, background-verified cleaners for hourly visits, deep-cleaning packages and recurring plans, with upfront prices, time-slot selection, live arrival tracking and ratings.',
    features: [
      'Lower commission and instant payouts for cleaners',
      'Team/company portal',
      'Packages plus hourly in one flow',
      'Gender/language preference matching',
      'Quality guarantee with photo evidence',
      'BNPL in KSA',
    ],
  },
  {
    slug: 'ac-repair-and-maintenance',
    name: 'AC Repair & Maintenance',
    category: 'Home Services',
    icon: 'tools',
    appName: 'Tabreed',
    market: 'Saudi',
    tagline:
      'Tabreed lets households, offices, shops and landlords in Saudi Arabia book AC repair, gas refill, cleaning, installation and relocation from verified technicians, with transparent visit charges, on-site quotes the customer approves in the app, spare-part and workmanship warranty, and live technician tracking.',
    features: [
      'Multi-brand independent service',
      'Digital unit registry with QR and history',
      'In-app diagnostics/quote approval',
      'AMC auto-scheduling before summer',
      'Parts warranty tracking',
      'Landlord portfolio dashboard',
    ],
  },
  {
    slug: 'plumber-and-electrician-booking',
    name: 'Plumber & Electrician Booking',
    category: 'Home Services',
    icon: 'tools',
    appName: 'Fanni',
    market: 'Both',
    tagline:
      'Fanni lets households and small businesses book a verified plumber or electrician instantly or for a scheduled slot, get an upfront visit charge and a fixed-price quote approved in the app, pay securely, and receive a warranty on workmanship.',
    features: [
      'Instant plus scheduled in one app',
      'Shared quote/approval flow with price-book guardrails',
      'Workmanship warranty',
      'Multi-trade visit',
      'Landlord portfolio dashboard',
      'Low commission with instant payouts',
    ],
  },
  {
    slug: 'car-wash-at-home',
    name: 'Car Wash at Home',
    category: 'Home Services',
    icon: 'tools',
    appName: 'Lamaa',
    market: 'Both',
    tagline:
      'Lamaa brings a professional car wash to the customer\'s parking spot — apartment basement, office car park, villa driveway — on a booked slot or a recurring monthly plan.',
    features: [
      'Recurring plans with fixed slot and parking-spot memory',
      'Photo proof',
      'Apartment-cluster pricing (more cars in one building = lower price)',
      'Pause/skip rollover',
      'Fleet billing',
      'Low-water methods',
    ],
  },
  {
    slug: 'pest-control-booking',
    name: 'Pest Control Booking',
    category: 'Home Services',
    icon: 'tools',
    appName: 'Mubeed',
    market: 'Both',
    tagline:
      'Mubeed lets households book licensed pest-control companies and technicians for inspection and treatment (cockroaches, termites, bed bugs, rodents, mosquitoes, ants), with transparent per-area pricing, safe-chemical information, follow-up visit scheduling and annual protection plans with automatic reminders.',
    features: [
      'Marketplace of verified licensed firms with transparent prices',
      'Mandatory chemical disclosure and re-entry time',
      'Automatic follow-up scheduling tied to pest type',
      'Digital warranty',
      'Property-manager portal',
    ],
  },
  {
    slug: 'laundry-pickup-and-delivery',
    name: 'Laundry Pickup & Delivery',
    category: 'Home Services',
    icon: 'tools',
    appName: 'Nadhif',
    market: 'Both',
    popular: true,
    tagline:
      'Nadhif collects dirty laundry from the customer\'s door in a booked slot, processes it at partner laundries (wash & fold, dry clean, steam press, specialty such as thobes, abayas, sarees, bedding), tags each item for tracking, and returns it clean in 24–72 hours.',
    features: [
      'Unified marketplace of vetted laundries',
      'Item-level tagging and tracking',
      'Pre-pickup photo of stains/damage',
      'Per-item and per-kg in one cart',
      'Preference profile (starch, fold/hang, fragrance)',
      'Subscriptions',
    ],
  },
  {
    slug: 'maid-housekeeper-hiring',
    name: 'Maid / Housekeeper Hiring',
    category: 'Home Services',
    icon: 'tools',
    appName: 'Aoun',
    market: 'Saudi',
    tagline:
      'Aoun helps Saudi families find, compare and hire domestic workers (housekeepers, cooks, nannies, drivers, private nurses) through MHRSD-licensed recruitment offices and Musaned-linked contracts, and offers monthly or hourly/visit-based housekeeping via vetted partner companies for families who do not want a live-in worker.',
    features: [
      'One comparison hub across licensed offices',
      'Transparent all-in cost',
      'Escrow and guarantee tracking',
      'Hourly-visit option for no-sponsorship needs',
      'Family reviews of offices',
    ],
  },
  {
    slug: 'packers-and-movers',
    name: 'Packers & Movers',
    category: 'Home Services',
    icon: 'tools',
    appName: 'Naqla',
    market: 'Both',
    tagline:
      'Naqla is a marketplace where families shifting homes (and small offices) build an inventory list with photos, receive competing fixed quotes from verified movers, book a date, pay a deposit into escrow, and track the move live — packing, loading, transit, unloading and furniture assembly — with damage protection and digital hand-over checklists.',
    features: [
      'Inventory-driven line-item quotes',
      'Competing bids',
      'Escrow with milestone release',
      'Damage protection and digital checklists',
      'AI inventory capture',
      'Local specifics (villa/compound access, lift booking, society NOC)',
    ],
  },
  {
    slug: 'salon-and-beauty-at-home',
    name: 'Salon & Beauty at Home',
    category: 'Home Services',
    icon: 'tools',
    appName: 'Zeena',
    market: 'Both',
    popular: true,
    tagline:
      'Zeena lets women book vetted female beauticians at home — hair, makeup, henna, nails, waxing, facials, spa, bridal and occasion packages — choosing a service menu, a specific beautician, slot and package, with a safety-first model (female-only providers for female customers, ID-verified professionals, SOS, product transparency).',
    features: [
      'Choose-your-beautician with portfolios',
      'Bridal/occasion bundle planner',
      'Safety suite (verified women, SOS, share trip with family)',
      'Seasonal scheduling (Eid, Ramadan, wedding season, Karwa Chauth, Diwali)',
      'Pros keep 75–80%',
    ],
  },
  {
    slug: 'handyman-and-furniture-assembly',
    name: 'Handyman & Furniture Assembly',
    category: 'Home Services',
    icon: 'tools',
    appName: 'Hadhir',
    market: 'Both',
    tagline:
      'Hadhir connects households with vetted handymen for small jobs — furniture assembly (IKEA, Home Centre, Pan, local), TV mounting, curtain rods, shelves, door and lock fixes, minor plumbing/electrical, painting touch-ups, AC filter cleaning — through either fixed-price menu services or open task posting with quotes.',
    features: [
      'Brand-aware assembly pricing',
      'Photo/video quote',
      'Bundle discount for multiple tasks',
      'Workmanship warranty',
      'Simple Arabic/Hindi UX',
      'Low-commission for pros',
    ],
  },
  {
    slug: 'doctor-appointment-booking',
    name: 'Doctor Appointment Booking',
    category: 'Health',
    icon: 'hospital',
    appName: 'Tabeebi',
    market: 'Both',
    popular: true,
    tagline:
      'Tabeebi lets patients search doctors and clinics by specialty, insurance, language, gender and distance, see real availability, book in-clinic or video slots, get reminders, and keep visit history.',
    features: [
      'Flat clinic subscription (no lead tax)',
      'No-show reduction suite (deposit, WhatsApp confirm, waitlist)',
      'Live queue and wait-time',
      'Family accounts',
      'AI symptom-to-specialty guidance',
      'ABHA/Sehhaty-aligned records',
    ],
  },
  {
    slug: 'pharmacy-delivery',
    name: 'Pharmacy Delivery',
    category: 'Health',
    icon: 'hospital',
    appName: 'Dawaai',
    market: 'Both',
    popular: true,
    tagline:
      'Dawaai delivers prescription and OTC medicines, supplements and personal-care products from licensed pharmacies to the patient\'s door in 30–120 minutes, with prescription upload and pharmacist verification, refill reminders for chronic conditions, generic-substitute suggestions, and cold-chain handling for insulin and biologics.',
    features: [
      'Stock-aware multi-pharmacy routing',
      'Pharmacist chat on every Rx order',
      'Generics savings view',
      'Caregiver mode',
      'Cold-chain tracked delivery',
      'Strict compliance engine (schedule drug rules per country)',
    ],
  },
  {
    slug: 'lab-test-home-collection',
    name: 'Lab Test Home Collection',
    category: 'Health',
    icon: 'hospital',
    appName: 'Tahlili',
    market: 'Both',
    tagline:
      'Tahlili lets patients book blood, urine and other diagnostic tests with a phlebotomist visiting their home or office at a chosen slot, then delivers digital reports with trend charts and plain-language explanations.',
    features: [
      'Multi-lab marketplace',
      'Chain-of-custody tracking from home to lab',
      'Female phlebotomist option',
      'AI report explainer with trends',
      'Recurring chronic-care tests',
      'Corporate camps',
    ],
  },
  {
    slug: 'telemedicine-video-consult',
    name: 'Telemedicine / Video Consult',
    category: 'Health',
    icon: 'hospital',
    appName: 'Shifa Live',
    market: 'Both',
    tagline:
      'Shifa Live connects patients with licensed doctors by secure video, audio or chat — scheduled or instant — with e-prescription, lab-order, sick-leave certificate (where permitted), follow-up scheduling and a longitudinal health record.',
    features: [
      'Open marketplace plus doctor/clinic white-label tools',
      'Low-bandwidth-first video',
      'AI intake summary and scribe for doctors (doctor reviews)',
      'Seamless hand-off to home lab and pharmacy delivery',
      'Regional-language support',
      'Employer/insurer plans',
    ],
  },
  {
    slug: 'gym-and-fitness-tracker',
    name: 'Gym & Fitness Tracker',
    category: 'Health',
    icon: 'hospital',
    appName: 'Qowa',
    market: 'Both',
    tagline:
      'Qowa is an offline-first workout logger and progress tracker for gym-goers, home trainers and personal-training clients.',
    features: [
      'Arabic/Hindi-first logger',
      'Ramadan and women-only/home modes',
      'Trainer marketplace with adherence dashboards',
      'Local payment methods',
      'Generous free tier (unlimited logging)',
    ],
  },
  {
    slug: 'diet-and-calorie-tracker',
    name: 'Diet & Calorie Tracker',
    category: 'Health',
    icon: 'hospital',
    appName: 'Wazn',
    market: 'Both',
    tagline:
      'Wazn is a calorie and nutrition tracker whose food database actually knows what people eat in the Gulf and India: kabsa, mandi, jareesh, ful medames, shawarma, dates and Arabic coffee; roti, dal, idli, biryani, poha, thali and regional dishes.',
    features: [
      'Verified Saudi and Indian dish database',
      'Culturally aware units',
      'Ramadan and diabetic modes',
      'Free barcode scanning',
      'Voice/photo logging in local languages',
      'In-app dietitians',
    ],
  },
  {
    slug: 'women-s-health-and-period-tracker',
    name: 'Women\'s Health & Period Tracker',
    category: 'Health',
    icon: 'hospital',
    appName: 'Dawra',
    market: 'Both',
    tagline:
      'Dawra is a private, culturally aware cycle tracker with pregnancy mode, built for women in Saudi Arabia and India.',
    features: [
      'Ramadan/qada tracking',
      'Privacy-first on-device design with discreet mode',
      'Local-language and local-care-schedule content',
      'No data sale and no fetal-sex features',
      'Partner and doctor sharing under user control',
    ],
  },
  {
    slug: 'medicine-reminder',
    name: 'Medicine Reminder',
    category: 'Health',
    icon: 'hospital',
    appName: 'Jura',
    market: 'Both',
    tagline:
      'Jura helps people, especially older adults managing chronic conditions (diabetes, hypertension, heart disease), take the right medicine at the right time, and lets family caregivers know when a dose is missed.',
    features: [
      'Multi-channel caregiver escalation (push → SMS → WhatsApp → voice call)',
      'Elderly-first UI in Arabic/Hindi with voice',
      'Offline-first reliability',
      'Pack/prescription scanning',
      'Local pharmacy refill links',
      'Generous free tier',
    ],
  },
  {
    slug: 'clinic-management-system',
    name: 'Clinic Management System',
    category: 'Health',
    icon: 'hospital',
    appName: 'Shifa Clinic',
    market: 'Both',
    tagline:
      'Shifa Clinic is a cloud clinic management SaaS for independent clinics, polyclinics, dental, dermatology and specialty practices.',
    features: [
      'Both-market compliance in one product (NPHIES + ZATCA + ABDM + GST)',
      'Arabic-first and Hindi UI',
      'Small-clinic pricing with full back office',
      'AI scribe in AR/EN/HI',
      'WhatsApp-native patient workflows',
    ],
  },
  {
    slug: 'mental-wellness-and-meditation',
    name: 'Mental Wellness & Meditation',
    category: 'Health',
    icon: 'hospital',
    appName: 'Sakoon',
    market: 'Both',
    tagline:
      'Sakoon is a mental-wellness companion for young adults that combines guided meditation and breathing, sleep content, mood and journal tracking, validated self-check questionnaires, and access to licensed therapists, in Arabic, Hindi and English with culturally rooted content.',
    features: [
      'Native-language content and narrators',
      'Faith-compatible and Indian wellness traditions',
      'Integrated therapist booking with discreet billing',
      'Safety-first design with local crisis resources',
      'Affordable regional pricing',
    ],
  },
  {
    slug: 'blood-donor-finder',
    name: 'Blood Donor Finder',
    category: 'Health',
    icon: 'hospital',
    appName: 'RaktSetu',
    market: 'India',
    tagline:
      'RaktSetu connects patients\' families who urgently need blood with willing nearby donors, blood banks, and donation camps.',
    features: [
      'Verified requests',
      'Masked contact',
      'Eligibility-aware alerts',
      'Blood bank stock with donor mobilisation in one place',
      'Rare-group registry',
      'Multilingual UX',
    ],
  },
  {
    slug: 'quran-learning-and-tajweed',
    name: 'Quran Learning & Tajweed',
    category: 'Education',
    icon: 'school',
    appName: 'Tilawa',
    market: 'Saudi',
    tagline:
      'Tilawa is a structured Quran learning platform for children and adults: reading from zero (Noorani Qaida / Arabic letters), Tajweed rules with practice, memorisation (hifz) with spaced review (muraja\'ah), recitation audio from approved reciters, AI-assisted recitation feedback, and live one-to-one or group lessons with qualified tutors (including female tutors for girls and women).',
    features: [
      'Complete learning path with AI feedback and human tutors',
      'Parent dashboard and child-safe mode',
      'Saudi payment and compliance stack',
      'Scholarly verified text and review workflow',
      'Tahfeez centre tooling',
    ],
  },
  {
    slug: 'arabic-learning',
    name: 'Arabic Learning',
    category: 'Education',
    icon: 'school',
    appName: 'Lisan',
    market: 'Both',
    tagline:
      'Lisan teaches practical Arabic to non-native speakers: expatriates living and working in Saudi Arabia (over 13 million, many from India, Pakistan, Bangladesh, Philippines, Indonesia, Egypt), Indians preparing to move to the Gulf for work or study, and Indian students of Arabic (including Kerala, Hyderabad, Lucknow and universities teaching Arabic).',
    features: [
      'Saudi dialect plus MSA',
      'Job-specific tracks',
      'Instruction in native languages of expat workers',
      'Speaking-first approach',
      'Local pricing and payments',
      'Employer dashboard',
    ],
  },
  {
    slug: 'spoken-english',
    name: 'Spoken English',
    category: 'Education',
    icon: 'school',
    appName: 'Kalam',
    market: 'Both',
    tagline:
      'Kalam helps students and job seekers speak English fluently and confidently.',
    features: [
      'AI speaking practice combined with human tutors and live cohorts in one subscription',
      'Instruction in Arabic and eight Indian languages',
      'Outcome-driven tracks (interviews, workplace, IELTS/PTE)',
      'Institute tenancy',
      'Affordable regional pricing',
    ],
  },
  {
    slug: 'neet-jee-exam-prep',
    name: 'NEET/JEE Exam Prep',
    category: 'Education',
    icon: 'school',
    appName: 'Lakshya',
    market: 'India',
    tagline:
      'Lakshya is an exam-preparation platform for the two largest entrance exams in India: NEET-UG (medical, over 20 lakh candidates a year) and JEE Main/Advanced (engineering, over 12 lakh candidates).',
    features: [
      'Diagnosis-first adaptive plans',
      'Remediation loops',
      'Exam-realistic CBT with strong analytics',
      'Regional-language parity',
      'Wellbeing support',
      'And an institute white-label SaaS that lets small coaching centres compete',
    ],
  },
  {
    slug: 'school-parent-communication',
    name: 'School-Parent Communication',
    category: 'Education',
    icon: 'school',
    appName: 'Jisr',
    market: 'Both',
    tagline:
      'Jisr is a SaaS that connects private and international schools with parents through one app: notices, homework, attendance, fee collection, timetable, report cards, leave requests, parent-teacher meetings and two-way chat.',
    features: [
      'Truly bilingual AR/EN (+HI) with auto-translation',
      'One parent account across children and schools',
      'Fee collection with local rails and e-invoicing built in',
      'WhatsApp-first delivery with delivery receipts',
      '1-day self-serve setup',
      'Transparent per-student pricing',
    ],
  },
  {
    slug: 'tutor-finder',
    name: 'Tutor Finder',
    category: 'Education',
    icon: 'school',
    appName: 'Ustaz',
    market: 'Both',
    tagline:
      'Ustaz is a marketplace where parents and students find verified private tutors, book trial and recurring lessons (online, at the tutor\'s place or at the student\'s home) and pay safely with money held until the lesson is delivered.',
    features: [
      'Hybrid online / at-home / at-centre in one app',
      'Safety-first (document and background verification, session recording opt-in, parent present controls)',
      'Curriculum-exact search (Qudrat/Tahsili/IGCSE/CBSE/JEE/NEET)',
      'Gender and language preferences',
      'Escrow payments with local rails',
      'Parent progress notes after each lesson',
    ],
  },
  {
    slug: 'coding-for-kids',
    name: 'Coding for Kids',
    category: 'Education',
    icon: 'school',
    appName: 'Kodi',
    market: 'Both',
    tagline:
      'Kodi teaches children aged 8–16 to code through short interactive lessons, block-based and then text-based (Python/JavaScript) exercises, creative projects and live optional classes, ending in shareable certificates.',
    features: [
      'Native Arabic/Hindi pedagogy (not translations)',
      'Offline-first lessons',
      'Localised payments and pricing',
      'Walled-garden sharing with human + AI moderation',
      'Curriculum maps to national frameworks',
      'Hybrid path from blocks to Python with in-app interpreter',
    ],
  },
  {
    slug: 'coaching-institute-manager',
    name: 'Coaching Institute Manager',
    category: 'Education',
    icon: 'school',
    appName: 'BatchDesk',
    market: 'India',
    tagline:
      'BatchDesk is an all-in-one SaaS for small and mid-size coaching centres in India (JEE/NEET, board-exam tuition, UPSC/SSC/banking, CA/CS, NEET-PG, spoken English, skill classes).',
    features: [
      'End-to-end from lead to alumni for coaching specifically',
      'Fee engine with instalments/discounts/refund-per-policy',
      'Faculty payout by lectures taken',
      'Test series with OMR and rank analytics',
      'WhatsApp-first communication in Hindi',
      'Owner phone dashboard',
    ],
  },
  {
    slug: 'government-job-exam-prep',
    name: 'Government Job Exam Prep',
    category: 'Education',
    icon: 'school',
    appName: 'Sarkari Saathi',
    market: 'India',
    tagline:
      'Sarkari Saathi is a mobile-first preparation app for Indian government job aspirants (SSC CGL/CHSL/MTS/GD, IBPS/SBI banking, RRB NTPC/Group D/ALP, UPSC CSE prelims basics, State PSCs, Police/Constable, Teaching (CTET/TETs), Defence (NDA/CDS/Agniveer), Insurance, and State-level recruitment).',
    features: [
      'Verified job alerts with eligibility match and application tracker',
      'One daily "Saathi" plan (alerts + current affairs + 20 questions + one sectional)',
      'Hindi-first low-data design',
      'Honest pricing with refund-friendly annual pass',
      'Anti-fake-notice trust badge (official source link on every alert)',
    ],
  },
  {
    slug: 'kids-islamic-stories-and-duas',
    name: 'Kids Islamic Stories & Duas',
    category: 'Education',
    icon: 'school',
    appName: 'Qasasi',
    market: 'Saudi',
    tagline:
      'Qasasi is a child-safe Arabic-first app for ages 3–10 with illustrated and narrated stories of the Prophets and the Seerah, short moral tales (adab and akhlaq), everyday duas with audio and meaning, simple Quran short surahs for memorisation support, and playful games (matching, memory, drag-and-drop dua sequences, colouring).',
    features: [
      'Saudi-context Arabic content with scholar-review badges and sources',
      'Offline-first audio',
      'Bedtime mode',
      'Zero ads and zero chat',
      'Gentle habit rewards (Salah-time stars, Ramadan calendar)',
      'Local payments',
    ],
  },
  {
    slug: 'prayer-times-and-qibla',
    name: 'Prayer Times & Qibla',
    category: 'Religious',
    icon: 'mosque',
    appName: 'Awqat',
    market: 'Saudi',
    popular: true,
    tagline:
      'Awqat is a fast, accurate, offline-first prayer-times app for Saudi Arabia and Muslims travelling or living there: prayer times by Umm al-Qura (the official Saudi method) and other recognised methods, reliable Adhan notifications that survive battery optimisation, a Qibla compass that works in the Haramain and anywhere, a Hijri-aware home screen, mosque finder, and home/lock-screen widgets.',
    features: [
      'Official Umm al-Qura accuracy',
      'Battery-optimisation-proof Adhan',
      'Privacy-first (location stays on device)',
      'Light and fast (cold start < 1.5 s)',
      'Arabic-first accessible UI',
      'Local payments',
    ],
  },
  {
    slug: 'umrah-and-hajj-guide',
    name: 'Umrah & Hajj Guide',
    category: 'Religious',
    icon: 'mosque',
    appName: 'Rafiq',
    market: 'Saudi',
    tagline:
      'Rafiq ("companion") is an offline-first, step-by-step guide for performing Umrah and Hajj (Tamattu\', Qiran, Ifrad) with confidence: ritual walkthroughs with duas and audio, a Tawaf and Sa\'i counter, miqat and ihram guidance, detailed offline maps of Al-Masjid Al-Haram, Al-Masjid An-Nabawi, Mina, Arafat, Muzdalifah and the Jamarat, a Madinah ziyarat guide, checklists, health and safety tips, group tools to keep families together, and prayer times.',
    features: [
      'Truly offline',
      'Ritual-aware (knows which step you\'re at)',
      'Tawaf/Sa\'i counter with haptic guidance',
      'Group safety',
      'Mazhab-aware notes with scholar-reviewed sources (differences shown, no fatwa generation)',
      'Elderly and wheelchair mode',
    ],
  },
  {
    slug: 'ramadan-planner',
    name: 'Ramadan Planner',
    category: 'Religious',
    icon: 'mosque',
    appName: 'Ramadani',
    market: 'Both',
    tagline:
      'Ramadani is a seasonal companion that helps Muslims make the most of every day of Ramadan: accurate Suhoor and Iftar times with reminders, a 30-day planner (fasting, prayers, Taraweeh, Qur\'an khatm goals, dhikr, good deeds), a Qur\'an reading tracker with a personal khatm plan, a charity and Zakat/Fitrah toolkit with links to authorised giving platforms, daily duas and reflection, family and kids\' modes, Eid countdown and Laylat al-Qadr guidance.',
    features: [
      'A true day-by-day planner (not just timetable)',
      'Region-aware times (Umm al-Qura for KSA; Indian city methods with local announcement overrides)',
      'Family/kids mode',
      'Giving toolkit with verified partners',
      'Last-ten-nights mode',
      'Year-round fasting companion',
    ],
  },
  {
    slug: 'hijri-and-islamic-calendar',
    name: 'Hijri & Islamic Calendar',
    category: 'Religious',
    icon: 'mosque',
    appName: 'Taqwim',
    market: 'Saudi',
    tagline:
      'Taqwim is a lightweight, beautiful dual-calendar app for Saudi Arabia that shows the Hijri (Umm al-Qura) and Gregorian dates side by side, lists Islamic occasions (Ramadan, Eid al-Fitr, Eid al-Adha, Islamic New Year, Ashura, Isra\' and Mi\'raj, Laylat al-Qadr nights, Day of Arafah, White Days, Saudi National Day and Founding Day, school/work holidays), converts dates both ways, and sends reminders for events and personal occasions (birthdays, anniversaries, Zakat due date, instalment due dates) using either calendar.',
    features: [
      'Official-first accuracy with a visible "official / calculated" label',
      'Hijri-recurring personal events (birthday, Zakat anniversary)',
      'Device-calendar sync',
      'Widgets',
      'Printable dual-calendar sheets',
      'Saudi holiday/school-term packs',
    ],
  },
  {
    slug: 'temple-and-puja-booking',
    name: 'Temple & Puja Booking',
    category: 'Religious',
    icon: 'mosque',
    appName: 'Darshanam',
    market: 'India',
    tagline:
      'Darshanam lets devotees book darshan slots and pujas at temples across India (Kashi, Ujjain, Tirupati, Shirdi, Vaishno Devi, Puri, Rameswaram, Dwarka, Siddhivinayak, Sabarimala and regional temples), watch live aarti/darshan, offer chadhava (offerings) and e-donations, receive prasad at home, and hire verified pandits for home pujas (Griha Pravesh, Satyanarayan Katha, Navgraha Shanti, Rudrabhishek) online or in person.',
    features: [
      'Unified darshan + puja + prasad + pandit in one app; temple-authorised offerings only (visible authorisation badge); verified pandits; recurring-puja subscriptions tied to panchang; transparent price breakdown (puja cost, dakshina, platform fee, delivery); temple dashboard with real-time settlement; regional-language voice support for elders',
    ],
  },
  {
    slug: 'panchang-and-festival-calendar',
    name: 'Panchang & Festival Calendar',
    category: 'Religious',
    icon: 'mosque',
    appName: 'Tithi',
    market: 'India',
    tagline:
      'Tithi is an offline-first Hindu calendar and panchang app.',
    features: [
      'Fully offline computation with regional presets',
      'Clean accessible UI with large-text mode',
      'Per-festival reminder rules (eve, morning, muhurat start)',
      'Family card sharing',
      'Shared Nexa quality (RTL not needed; Hindi/regional first)',
    ],
  },
  {
    slug: 'matrimony-app',
    name: 'Matrimony App',
    category: 'Lifestyle',
    icon: 'sparkle',
    appName: 'Nasib',
    market: 'Both',
    tagline:
      'Nasib is a trust-first matrimony platform where singles and families find compatible partners using community, sect, education, profession and lifestyle filters, with strong identity verification and family-controlled privacy.',
    features: [
      'One engine for both Indian community matchmaking and Saudi family-led norms',
      'Nafath/Aadhaar-based verification',
      'Family Mode with wali approval',
      'Privacy by default',
      'Transparent pricing',
      'No unsolicited sales calls',
    ],
  },
  {
    slug: 'hr-and-attendance',
    name: 'HR & Attendance',
    category: 'Business Tools',
    icon: 'crm',
    appName: 'Dawam',
    market: 'Both',
    tagline:
      'Dawam helps SMEs track who worked where and when, manage leave and shifts, and produce payroll-ready numbers that meet local rules: Mudad/WPS salary files, GOSI contributions and end-of-service benefit in Saudi Arabia; EPF, ESI, Professional Tax, TDS and gratuity in India.',
    features: [
      'SME pricing per employee',
      'Same product for KSA and India with country rule packs',
      'Field-crew focus (offline punch, site geofences, face check)',
      'WhatsApp-based approvals and payslips',
      'Integration with POS (#081) shift data and CRM (#084)',
    ],
  },
  {
    slug: 'salon-and-clinic-appointment-booking',
    name: 'Salon & Clinic Appointment Booking',
    category: 'Business Tools',
    icon: 'crm',
    appName: 'Hajzi',
    market: 'Both',
    tagline:
      'Hajzi is a SaaS appointment and front-desk system for salons, barbershops, spas, beauty clinics, dental/dermatology clinics and small polyclinics.',
    features: [
      'Salon + clinic in one product with vertical modes',
      'Culturally aware (gender-specific, privacy)',
      'Local payments and tax invoices',
      'WhatsApp-first reminders',
      'Transparent SaaS pricing without mandatory marketplace commissions',
    ],
  },
  {
    slug: 'restaurant-table-reservation',
    name: 'Restaurant Table Reservation',
    category: 'Business Tools',
    icon: 'crm',
    appName: 'Tawla',
    market: 'Both',
    tagline:
      'Tawla lets restaurants, cafes and lounges take table reservations online, manage walk-in waitlists, and serve a QR-code digital menu, without paying per-diner commissions.',
    features: [
      'Zero per-diner commission',
      'QR menu + reservation + waitlist in one low-cost app',
      'Culturally aware seating (family sections, prayer-time pause, Ramadan Iftar slots)',
      'WhatsApp-first flow',
      'Tight link to #081 POS and #001 delivery',
    ],
  },
  {
    slug: 'field-sales-and-order-taking',
    name: 'Field Sales & Order Taking',
    category: 'Business Tools',
    icon: 'crm',
    appName: 'Jawla',
    market: 'Both',
    tagline:
      'Jawla equips distributors, wholesalers and FMCG/food/beverage suppliers with a mobile app for field sales representatives to follow beat plans, check in at outlets with GPS, take orders offline (pre-sell) or sell and invoice from the van (van sales), collect payments, and report market activity.',
    features: [
      'Distributor-friendly pricing',
      'Offline-first van sales with Bluetooth printing and ZATCA/GST-compliant invoices',
      'Arabic + Hindi + regional languages',
      'Retailer ordering link with WhatsApp',
      'Native integration with #081/#082 for billing and stock',
    ],
  },
  {
    slug: 'visitor-management',
    name: 'Visitor Management',
    category: 'Business Tools',
    icon: 'crm',
    appName: 'Ziyara',
    market: 'Both',
    tagline:
      'Ziyara replaces paper visitor registers at offices, factories, residential compounds, schools and clinics.',
    features: [
      'One product for offices',
      'Compounds',
      'Factories and clinics; offline-capable gate app; local ID flows (Iqama/National ID/Aadhaar-masked); WhatsApp pass delivery and host replies; low per-site pricing; links to #083 HR and #081 POS tenant platform',
    ],
  },
  {
    slug: 'loyalty-and-rewards',
    name: 'Loyalty & Rewards',
    category: 'Business Tools',
    icon: 'crm',
    appName: 'Wafa',
    market: 'Both',
    tagline:
      'Wafa gives cafes, salons, bakeries, pharmacies, small retailers and restaurant chains a no-hardware loyalty programme: digital stamp cards ("buy 9 coffees, get the 10th free"), points per spend, tiers, referral rewards, birthday offers and win-back campaigns.',
    features: [
      'Works with or without a POS',
      'One wallet for multiple merchants',
      'Apple/Google Wallet passes with geo-triggered reminders',
      'WhatsApp-native campaigns',
      'Local pricing',
      'Tight bundle with #081 POS',
    ],
  },
  {
    slug: 'property-rental-and-sale-listings',
    name: 'Property Rental & Sale Listings',
    category: 'Real Estate',
    icon: 'building',
    appName: 'Maskan',
    market: 'Both',
    tagline:
      'Maskan is a verified property portal for renting and buying homes, apartments, villas, land and commercial units.',
    features: [
      'Fresh-or-gone listings (auto-expiry + owner confirmation)',
      'Verification badges by market (REGA/Ejar in KSA, RERA/ownership proof in India)',
      'Masked chat and calling',
      'Rent-payment-mode filter (annual / quarterly / monthly) for KSA',
      'Transparent visibility pricing',
      'WhatsApp-native lead handling',
    ],
  },
  {
    slug: 'labour-staff-accommodation-finder',
    name: 'Labour / Staff Accommodation Finder',
    category: 'Real Estate',
    icon: 'building',
    appName: 'Sakan',
    market: 'Saudi',
    tagline:
      'Sakan is a B2B directory where companies, contractors and manpower suppliers find bed spaces, rooms, buildings and labour camps for their workers in Saudi cities, and where compound owners and housing operators list inventory and receive qualified enquiries.',
    features: [
      'Capacity-first data model (beds, rooms, bathrooms per head)',
      'Compliance badges',
      'Bulk RFQ to multiple lister accounts',
      'Multi-language worker-facing pages',
      'Vacancy calendar',
    ],
  },
  {
    slug: 'pg-and-hostel-finder',
    name: 'PG & Hostel Finder',
    category: 'Real Estate',
    icon: 'building',
    appName: 'Basera',
    market: 'India',
    tagline:
      'Basera helps students and young working professionals in Indian cities find, compare and book paying-guest (PG) accommodation, hostels and co-living beds near their college or office, and gives PG owners a free-to-start listing and booking channel with digital rent collection.',
    features: [
      'Independent-PG coverage with branded-level transparency',
      'Safety-first filters and badges',
      'Token booking with refund protection',
      'Owner tools (vacancy + UPI rent)',
      'Vernacular UI and parent-friendly share view',
    ],
  },
  {
    slug: 'hotel-and-chalet-booking',
    name: 'Hotel & Chalet Booking',
    category: 'Travel',
    icon: 'plane',
    appName: 'Istiraha',
    market: 'Saudi',
    tagline:
      'Istiraha is a Saudi-first booking app for short stays: hotels, apart-hotels, chalets, istirahat (private leisure compounds with pool and majlis), farms and resorts.',
    features: [
      'Domestic-leisure-first',
      'Per-night and day-use in one engine',
      'Split payment among guests',
      'Hijri/Gregorian pricing calendars for Eid and seasons',
      'Host dashboard with revenue suggestions',
      'Lower take rate for verified hosts',
    ],
  },
  {
    slug: 'tour-and-activity-booking',
    name: 'Tour & Activity Booking',
    category: 'Travel',
    icon: 'plane',
    appName: 'Rihla',
    market: 'Both',
    tagline:
      'Rihla is a marketplace for bookable tours, attraction tickets, day trips, desert and adventure experiences, cultural walks and licensed guides.',
    features: [
      'Local-operator-first with low commission',
      'Licensed-guide verification',
      'Unified KSA + India catalogue',
      'Pay-in-parts',
      'Offline tickets',
      'Operator scanning app and safety rating for adventure activities',
    ],
  },
  {
    slug: 'event-ticketing',
    name: 'Event Ticketing',
    category: 'Events',
    icon: 'ticket',
    appName: 'Tazkara',
    market: 'Both',
    tagline:
      'Tazkara is a ticketing platform for concerts, festivals, comedy, sports, exhibitions, workshops, theatre and community events.',
    features: [
      'All-in transparent pricing',
      'Self-serve organiser onboarding with fast payouts',
      'Anti-bot waiting room',
      'Capped official resale',
      'Wallet passes',
      'Offline access control and bilingual WhatsApp ticket delivery',
    ],
  },
  {
    slug: 'wedding-hall-and-vendor-booking',
    name: 'Wedding Hall & Vendor Booking',
    category: 'Events',
    icon: 'ticket',
    appName: 'Farah',
    market: 'Both',
    tagline:
      'Farah is a wedding and family-event marketplace where families find, compare, request quotes from and book wedding halls (qaat al-afrah), banquet venues, caterers, photographers and videographers, decorators/kosha designers, makeup artists, mehendi artists, bands and zaffa troupes, wedding cards and cakes, plus ready-made packages.',
    features: [
      'Bookable (not just lead-gen) halls and vendors with real calendars',
      'Milestone deposits with protection',
      'Gender-aware services for KSA',
      'Hijri/Eid and muhurat-aware date picker',
      'Multi-event planning with budget and guest list',
      'No lead resale',
    ],
  },
  {
    slug: 'sports-venue-booking-padel-turf',
    name: 'Sports Venue Booking (Padel/Turf)',
    category: 'Events',
    icon: 'ticket',
    appName: 'Malaab',
    market: 'Both',
    tagline:
      'Malaab lets players find and book padel courts, football/cricket turfs, tennis and badminton courts, basketball and futsal pitches, swimming lanes and other sports slots by hour, and lets them split the cost with teammates through payment links.',
    features: [
      'Multi-sport single app for KSA and India',
      'Split-payment by link with auto-release of unpaid shares',
      'Open matches for padel and turf',
      'Women-only slots',
      'Ramadan/night-time pricing',
      'Local payments and ZATCA/GST invoices',
    ],
  },
  {
    slug: 'job-portal-for-blue-collar-workers',
    name: 'Job Portal for Blue-collar Workers',
    category: 'Jobs',
    icon: 'briefcase',
    appName: 'Amal',
    market: 'Both',
    popular: true,
    tagline:
      'Amal connects blue-collar and skilled-trade workers (drivers, electricians, plumbers, welders, helpers, cleaners, security guards, delivery riders, retail and warehouse staff, cooks, technicians) with employers, contractors and staffing agencies.',
    features: [
      'Voice-first onboarding in 10+ languages',
      'Verified employer and fair-recruitment guarantees (no fees to workers)',
      'Clear compensation package (salary, overtime, food, accommodation, transport, contract length)',
      'Trade-test badges',
      'WhatsApp-native apply and interview scheduling',
      'Outcome-based employer pricing',
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/**
 * The catalogue size is quoted all over the site. Derive it here so adding a
 * product can never leave a stale "13 platforms" behind.
 */
export const productCount = products.length;

/** The recognisable everyday apps highlighted on the home page. */
export const popularProducts = products.filter((p) => p.popular);

const NUMBER_WORDS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen', 'twenty',
];

/** Lower-case word form, e.g. "seventeen". Falls back to digits past twenty. */
export const productCountWord = NUMBER_WORDS[productCount] ?? String(productCount);

/** Capitalised word form for use at the start of a heading or sentence. */
export const ProductCountWord =
  productCountWord.charAt(0).toUpperCase() + productCountWord.slice(1);
