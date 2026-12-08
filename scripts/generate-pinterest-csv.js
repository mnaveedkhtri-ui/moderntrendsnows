const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const productsPath = path.join(ROOT, 'data', 'products.ts');
const blogPath = path.join(ROOT, 'data', 'blog-posts.ts');

const productsTs = fs.readFileSync(productsPath, 'utf8');
const blogTs = fs.readFileSync(blogPath, 'utf8');

function clampText(str, maxLen) {
  const clean = String(str || '').replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen - 3).trimEnd() + '...';
}

const prodArrayMatch = productsTs.match(/export const PRODUCTS: Product\[\] = (\[[\s\S]*?\]);/);
if (!prodArrayMatch) throw new Error('Failed to parse PRODUCTS array in products.ts');
const products = eval(prodArrayMatch[1]);

const bpArrayMatch = blogTs.match(/export const BLOG_POSTS: BlogPost\[\] = (\[[\s\S]*\]);?\s*$/);
if (!bpArrayMatch) throw new Error('Failed to parse BLOG_POSTS array in blog-posts.ts');
const blogPosts = eval(bpArrayMatch[1]);

console.log(`Parsed ${products.length} products and ${blogPosts.length} blog posts.`);

const boardMap = {
  Workspace: 'Aesthetic Desk Setup 2026',
  Lighting: 'Ambient Lighting & Room Decor',
  Living: 'Minimalist Workspace Inspiration',
  Gadgets: 'Viral Tech Gadgets & EDC',
};

const allCandidatePins = [];

// 1. High-Intent Engineering Calculators & Research (High Priority)
const toolPins = [
  {
    title: '34-Inch Ultrawide vs Dual 27-Inch Monitor Size Calculator (2026)',
    img: 'https://www.moderntrendsnow.store/blog/ultrawide-vs-dual27-desk-fit-blueprint.png',
    board: 'Aesthetic Desk Setup 2026',
    desc: 'Compare 34-inch ultrawide vs dual 27-inch monitors for 48in, 55in, and 60in desks. Check +49% pixel area, Retina viewing distance, and C-clamp safety! #ultrawide #dualmonitor #desksetup #workspace',
    link: 'https://www.moderntrendsnow.store/tools/ultrawide-vs-dual-monitor-calculator',
  },
  {
    title: 'Standing Desk + Walking Pad Height Chart & Calculator (+4-6 in Rule)',
    img: 'https://www.moderntrendsnow.store/blog/standing-desk-walking-pad-height-diagram.png',
    board: 'Minimalist Workspace Inspiration',
    desc: 'Walking pad adds 4 to 6 inches to your standing height plus the +35 lb motor buffer rule! Calculate your exact sit-stand + walking desk setup cleanly. #walkingpad #standingdesk #ergonomics #homeoffice',
    link: 'https://www.moderntrendsnow.store/blog/standing-desk-height-with-walking-pad-setup-guide',
  },
  {
    title: '2026 Standing Desk Height Chart & Sit-Stand Calculator (Inches & cm)',
    img: 'https://www.moderntrendsnow.store/blog/ergonomic-desk-height-chart.png',
    board: 'Minimalist Workspace Inspiration',
    desc: 'Free ISO 9241-5 and UK HSE DSE height matrix from 5ft 0in to 6ft 4in. Find exact sitting desk height, standing preset, and chair alignment in seconds. #standingdesk #desksetup #ergonomics',
    link: 'https://www.moderntrendsnow.store/tools/standing-desk-height-chart',
  },
  {
    title: 'Ergonomic Sitting & Standing Desk Height Chart 2026 + Calculator',
    img: 'https://www.moderntrendsnow.store/blog/pin-ergonomic-desk-cheat-sheet.png',
    board: 'Minimalist Workspace Inspiration',
    desc: 'Calculate exact sitting desk height, motorized standing desk elevation, chair pan height, and monitor riser clearance using ISO 9241-5 math. #desksetup #ergonomics #standingdesk #homeoffice',
    link: 'https://www.moderntrendsnow.store/tools/ergonomic-desk-height-calculator',
  },
  {
    title: 'Dual Monitor Shelf vs Monitor Arm: Viewing Distance & Load Blueprint',
    img: 'https://www.moderntrendsnow.store/blog/pin-dual-monitor-blueprint.png',
    board: 'Aesthetic Desk Setup 2026',
    desc: 'Stop risking C-clamp crush on thin desktops. Model Retina viewing distance, dual 27-inch span, and hardwood desk shelf capacity interactively. #dualmonitor #desksetup #minimalistdesk #workspace',
    link: 'https://www.moderntrendsnow.store/tools/monitor-viewing-distance-calculator',
  },
  {
    title: 'Office Chair with Footrest Height Calculator & Posture Guide (2026)',
    img: 'https://www.moderntrendsnow.store/blog/pin-office-chair-footrest-cheat-sheet.png',
    board: 'Minimalist Workspace Inspiration',
    desc: 'Calculate natural popliteal seat height, fixed 29-inch desk chair elevation, required under-desk footrest lift, and ergonomic posture balance. #officechair #ergonomics #footrest #desksetup',
    link: 'https://www.moderntrendsnow.store/tools/chair-footrest-height-calculator',
  },
  {
    title: '5 Spatial Rules For A Clutter-Free Minimalist Desk Setup 2026',
    img: 'https://www.moderntrendsnow.store/blog/pin-minimalist-desk-checklist.png',
    board: 'Minimalist Workspace Inspiration',
    desc: 'Plan desk width, 75% mechanical keyboards, vertical laptop docks, and XXL leather or felt desk mats using our interactive desk footprint calculator. #minimalistworkspace #deskmat #mechanicalkeyboard',
    link: 'https://www.moderntrendsnow.store/tools/desk-mat-keyboard-fit-calculator',
  },
  {
    title: 'Standing Desk Cable Routing Math + Free Slack Calculator',
    img: 'https://www.moderntrendsnow.store/blog/cable-slack-architecture-diagram.png',
    board: 'Aesthetic Desk Setup 2026',
    desc: 'Calculate exact power cord travel length and articulated magnetic cable spine vertebrae for standing desks up to 52 inches cleanly. #standingdesk #cablemanagement #desksetup',
    link: 'https://www.moderntrendsnow.store/tools/standing-desk-cable-slack-calculator',
  },
  {
    title: '2026 ISO 9241-5 Desk Height & Ergonomics Open Benchmark Dataset',
    img: 'https://www.moderntrendsnow.store/blog/monitor-distance-load-chart.png',
    board: 'Minimalist Workspace Inspiration',
    desc: 'Complete anthropometric sitting desk height, standing elevation, and 29-inch fixed desk wrist strain dataset (CSV & JSON) from 5ft 0in to 6ft 4in. #ergonomics #desksetup #workspacesetup',
    link: 'https://www.moderntrendsnow.store/research/2026-ergonomic-desk-standards',
  },
];

toolPins.forEach((p) => {
  allCandidatePins.push([
    clampText(p.title, 98),
    p.img,
    p.board,
    clampText(p.desc, 490),
    p.link,
  ]);
});

// 2. Newest-First Field Guides
[...blogPosts].reverse().forEach((post) => {
  allCandidatePins.push([
    clampText(post.title, 98),
    post.coverImage,
    'Minimalist Workspace Inspiration',
    clampText(
      `${post.metaDescription} Workspace engineering guide by Modern Trends Now. #desksetup #minimalistdesk #ergonomics #homeoffice`,
      490
    ),
    `https://www.moderntrendsnow.store/blog/${post.slug}`,
  ]);
});

// 3. Newest-First Products (pushes new Walking Pad, Dual Arm, Vertical Mouse, USB-C Dock, Cable Tray, Clamp Plate first!)
[...products].reverse().forEach((p) => {
  const board = boardMap[p.category] || 'Aesthetic Desk Setup 2026';
  allCandidatePins.push([
    clampText(p.title, 98),
    p.imageUrl,
    board,
    clampText(
      `${p.tagline} ${p.description} #desksetup #aesthetic #viralgadgets #moderntrendsnow #${p.category.toLowerCase()}`,
      490
    ),
    `https://www.moderntrendsnow.store/#product-${p.id}`,
  ]);
});

// Schedule cleanly across 30 days (Dec 9, 2026 -> Jan 7, 2027), 3 pins/day (09:00, 15:00, 21:00 UTC) = 90 total pins!
const TOTAL_DAYS = 30;
const SLOTS_UTC = ['09:00:00', '15:00:00', '21:00:00'];
const startDate = new Date('2026-12-09T00:00:00Z');
const TOTAL_PINS = TOTAL_DAYS * SLOTS_UTC.length;

const scheduledRows = [['Title', 'Media URL', 'Pinterest board', 'Description', 'Link', 'Publish date']];

for (let i = 0; i < TOTAL_PINS; i++) {
  const dayOffset = Math.floor(i / SLOTS_UTC.length);
  const slotTime = SLOTS_UTC[i % SLOTS_UTC.length];
  const d = new Date(startDate.getTime() + dayOffset * 86400000);
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const publishDate = `${yyyy}-${mm}-${dd}T${slotTime}`;

  const pin = allCandidatePins[i % allCandidatePins.length];
  scheduledRows.push([...pin, publishDate]);
}

const csvContent = scheduledRows
  .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
  .join('\n');

const outputPath = path.join(ROOT, 'public', 'pinterest_bulk_pins.csv');
fs.writeFileSync(outputPath, csvContent, 'utf8');

console.log(`Successfully scheduled ${scheduledRows.length - 1} pins across ${TOTAL_DAYS} days (Dec 9, 2026 -> Jan 7, 2027) in ${outputPath}`);
