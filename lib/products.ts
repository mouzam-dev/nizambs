import type { IconKey } from './icons';

export type Product = {
  slug: string;
  name: string;
  category: 'Business Operations' | 'Industry Platforms' | 'Digital Platforms';
  icon: IconKey;
  tagline: string;
  features: string[];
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
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/**
 * The catalogue size is quoted all over the site. Derive it here so adding a
 * product can never leave a stale "13 platforms" behind.
 */
export const productCount = products.length;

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
