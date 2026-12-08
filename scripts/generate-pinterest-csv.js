const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const productsPath = path.join(ROOT, 'data', 'products.ts');
const blogPath = path.join(ROOT, 'data', 'blog-posts.ts');

const productsTs = fs.readFileSync(productsPath, 'utf8');
const blogTs = fs.readFileSync(blogPath, 'utf8');

function cleanTitleText(str, maxLen) {
  let clean = String(str || '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/["“”]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen).replace(/\s+\S*$/, '').trim();
  return (sliced || clean.slice(0, maxLen)).replace(/[:\-–&,]+$/, '').trim();
}

function clampText(str, maxLen) {
  const clean = String(str || '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 3).replace(/\s+\S*$/, '').trim();
  return `${sliced || clean.slice(0, maxLen - 3).trimEnd()}...`;
}

function buildKeywords(...parts) {
  const tokens = parts
    .join(', ')
    .toLowerCase()
    .replace(/[^a-z0-9,\s-]/g, ' ')
    .split(',')
    .map((s) => s.trim().replace(/\s+/g, ' '))
    .filter((s) => s.length >= 3);
  return [...new Set(tokens)].slice(0, 8).join(', ');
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
    cleanTitleText(p.title, 98),
    p.img,
    p.board,
    clampText(p.desc, 490),
    p.link,
    buildKeywords(p.board, p.title, 'desk setup, home office, ergonomics, workspace calculator'),
  ]);
});

// 2. Newest-First Field Guides
[...blogPosts].reverse().forEach((post) => {
  allCandidatePins.push([
    cleanTitleText(post.title, 98),
    post.coverImage,
    'Minimalist Workspace Inspiration',
    clampText(
      `${post.metaDescription} Workspace engineering guide by Modern Trends Now. #desksetup #minimalistdesk #ergonomics #homeoffice`,
      490
    ),
    `https://www.moderntrendsnow.store/blog/${post.slug}`,
    buildKeywords('minimalist desk setup, ergonomic home office, workspace guide', post.category || '', post.slug.replace(/-/g, ' ')),
  ]);
});

// 3. Newest-First Products (pushes new Walking Pad, Dual Arm, Vertical Mouse, USB-C Dock, Cable Tray, Clamp Plate first!)
[...products].reverse().forEach((p) => {
  const board = boardMap[p.category] || 'Aesthetic Desk Setup 2026';
  allCandidatePins.push([
    cleanTitleText(p.title, 98),
    p.imageUrl,
    board,
    clampText(
      `${p.tagline} ${p.description} #desksetup #aesthetic #viralgadgets #moderntrendsnow #${p.category.toLowerCase()}`,
      490
    ),
    `https://www.moderntrendsnow.store/#product-${p.id}`,
    buildKeywords(board, p.category, p.title, 'desk aesthetic, tech accessories, prime desk gear'),
  ]);
});

// 4. Bonus Viral Ergonomic & Aesthetic Comparison Angles (ensures 90 unique pins with 0 duplicate titles)
const bonusViralPins = [
  {
    title: 'Dual 27-Inch vs 34-Inch Ultrawide: Best Fit for 48in & 60in Desks',
    img: 'https://www.moderntrendsnow.store/blog/ultrawide-vs-dual27-desk-fit-blueprint.png',
    board: 'Aesthetic Desk Setup 2026',
    desc: 'Should you buy a 34-inch ultrawide or dual 27-inch displays? Compare exact width overhang, speaker space, and bezel ergonomics for your desk width! #ultrawide #dualmonitor #desksetup #workspace',
    link: 'https://www.moderntrendsnow.store/tools/ultrawide-vs-dual-monitor-calculator',
    kw: '34 inch ultrawide vs dual 27, monitor size comparison, desk setup 2026, dual monitor arm',
  },
  {
    title: 'IKEA Honeycomb vs Solid Wood Desk: Monitor Arm C-Clamp Safety',
    img: 'https://www.moderntrendsnow.store/blog/pin-dual-monitor-blueprint.png',
    board: 'Aesthetic Desk Setup 2026',
    desc: 'Do not crush thin IKEA Lagkapten or glass tabletops with heavy monitor arms. Check exact clamp torque and steel reinforcement rules interactively. #desksetup #ikeahacks #monitorarm #workspace',
    link: 'https://www.moderntrendsnow.store/tools/monitor-viewing-distance-calculator',
    kw: 'monitor arm clamp plate, ikea desk reinforcement, vesa mount guide, desk setup tips',
  },
  {
    title: 'Under-Desk Walking Pad Height Rule (+4 to 6 Inches Standing Formula)',
    img: 'https://www.moderntrendsnow.store/blog/standing-desk-walking-pad-height-diagram.png',
    board: 'Minimalist Workspace Inspiration',
    desc: 'Stop straining shoulders when walking at your standing desk! Model deck thickness (+4.5–6 in) and the +35 lb motor lift buffer before buying. #walkingpad #standingdesk #wfh #ergonomics',
    link: 'https://www.moderntrendsnow.store/blog/standing-desk-height-with-walking-pad-setup-guide',
    kw: 'walking pad standing desk height, under desk treadmill setup, standing desk ergonomics, wfh fitness',
  },
  {
    title: 'Fix Wrist & Knee Strain on 29-Inch Fixed Desks (Footrest Geometry)',
    img: 'https://www.moderntrendsnow.store/blog/pin-office-chair-footrest-cheat-sheet.png',
    board: 'Minimalist Workspace Inspiration',
    desc: 'Most standard 29-inch desks are too tall for people under 6ft! Calculate your exact chair lift and under-desk footrest height for zero wrist pain. #officechair #footrest #ergonomics #homeoffice',
    link: 'https://www.moderntrendsnow.store/tools/chair-footrest-height-calculator',
    kw: 'under desk footrest height, ergonomic chair posture, 29 inch desk fix, wrist strain prevention',
  },
  {
    title: 'Zero-Clutter Cable Management Formula for Sit-Stand Desks (2026)',
    img: 'https://www.moderntrendsnow.store/blog/cable-slack-architecture-diagram.png',
    board: 'Aesthetic Desk Setup 2026',
    desc: 'Never snap a power cord at 48-inch standing height! Calculate exact drip-loop slack, no-drill steel cable trays, and magnetic spine length. #cablemanagement #standingdesk #desksetup #cleanworkspace',
    link: 'https://www.moderntrendsnow.store/tools/standing-desk-cable-slack-calculator',
    kw: 'standing desk cable management, under desk cable tray, clean desk wiring, minimalist desk setup',
  },
  {
    title: 'XXL Desk Mat vs 75% Mechanical Keyboard Footprint Fit Ratio (2026)',
    img: 'https://www.moderntrendsnow.store/blog/pin-minimalist-desk-checklist.png',
    board: 'Minimalist Workspace Inspiration',
    desc: 'Compare 31x15 vs 36x17 leather and wool felt desk mats for 75% mechanical keyboards, vertical mice, and horizontal studio mouse glide space. #deskmat #mechanicalkeyboard #minimalistdesk #edc',
    link: 'https://www.moderntrendsnow.store/tools/desk-mat-keyboard-fit-calculator',
    kw: 'xxl desk mat size, 75 percent mechanical keyboard, leather desk pad, minimalist workspace',
  },
];

bonusViralPins.forEach((p) => {
  allCandidatePins.push([
    cleanTitleText(p.title, 98),
    p.img,
    p.board,
    clampText(p.desc, 490),
    p.link,
    p.kw,
  ]);
});

// Guarantee 100% unique titles (Pinterest rejects duplicate titles in Bulk Create CSV)
const seenTitles = new Set();
const uniqueCandidatePins = allCandidatePins.filter((pin) => {
  const key = pin[0].toLowerCase();
  if (seenTitles.has(key)) return false;
  seenTitles.add(key);
  return true;
});

// Schedule cleanly across 30 days (Dec 9, 2026 -> Jan 7, 2027), 3 pins/day (03:00, 08:00, 13:00 UTC) = 90 unique pins (all strictly < 30 days from Dec 8 14:20 UTC)!
const TOTAL_DAYS = 30;
const SLOTS_UTC = ['03:00:00', '08:00:00', '13:00:00'];
const startDate = new Date('2026-12-09T00:00:00Z');
const TOTAL_PINS = Math.min(uniqueCandidatePins.length, TOTAL_DAYS * SLOTS_UTC.length);

const scheduledRows = [['Title', 'Media URL', 'Pinterest board', 'Description', 'Link', 'Publish date', 'Keywords']];

for (let i = 0; i < TOTAL_PINS; i++) {
  const dayOffset = Math.floor(i / SLOTS_UTC.length);
  const slotTime = SLOTS_UTC[i % SLOTS_UTC.length];
  const d = new Date(startDate.getTime() + dayOffset * 86400000);
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const publishDate = `${yyyy}-${mm}-${dd}T${slotTime}`;

  const [title, mediaUrl, board, desc, link, keywords] = uniqueCandidatePins[i];
  scheduledRows.push([title, mediaUrl, board, desc, link, publishDate, keywords]);
}

const csvContent = scheduledRows
  .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
  .join('\n');

const outputPath = path.join(ROOT, 'public', 'pinterest_bulk_pins.csv');
fs.writeFileSync(outputPath, csvContent, 'utf8');

console.log(`Successfully scheduled ${scheduledRows.length - 1} pins across ${TOTAL_DAYS} days (Dec 9, 2026 -> Jan 7, 2027) in ${outputPath}`);
