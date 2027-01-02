import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import { BLOG_POSTS } from '@/data/blog-posts';

export const dynamic = 'force-dynamic';

const BASE_URL = 'https://www.moderntrendsnow.store';

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function clampPinTitle(raw: string, maxLen = 98): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 45 ? sliced.slice(0, lastSpace) : sliced).replace(/[:\-|,&]+$/, '').trim();
}

function resolveImageMeta(rawUrl: string): { url: string; type: string; length: number } {
  const fullUrl = rawUrl.startsWith('/') ? `${BASE_URL}${rawUrl}` : rawUrl;
  const type = fullUrl.toLowerCase().includes('.png') ? 'image/png' : 'image/jpeg';
  let length = 180000;
  try {
    if (fullUrl.startsWith(BASE_URL)) {
      const rel = fullUrl.slice(BASE_URL.length).replace(/^\//, '');
      const localPath = path.join(process.cwd(), 'public', rel);
      if (fs.existsSync(localPath)) {
        length = fs.statSync(localPath).size || 180000;
      }
    }
  } catch {
    length = 180000;
  }
  return {
    url: escapeXml(fullUrl),
    type,
    length,
  };
}

export async function GET() {
  const anchorTime = new Date('2026-12-31T09:00:00Z').getTime();

  // 0. Open Benchmark Hub & Flagship Free Tools (zero spammy product catalog pins!)
  const toolsAndResearch = [
    {
      title: 'Binary Translator & ASCII Decoder (Text to Binary, Hex & Octal)',
      url: `${BASE_URL}/tools/binary-translator`,
      desc: 'Free auto-detect binary translator and binary decoder with instant Text to Binary and Binary to ASCII/UTF-8 conversion, Hex, Decimal, Octal, and an interactive 8-bit weight inspector. #binary #computerscience #coding #ascii #tech',
      category: 'Free Developer Tools',
      img: `${BASE_URL}/tools/binary-translator-og-2026.jpg`,
    },
    {
      title: 'Glitch & Tiny Text Generator (Zalgo, Small Caps & Subscript)',
      url: `${BASE_URL}/tools/glitch-tiny-text-generator`,
      desc: 'Create copy-paste cursed zalgo glitch text with adjustable intensity (1 to 10) and UTF-16 Discord counter, plus small caps, tiny superscript, subscript, and upside down text. Zero login. #discord #fonts #unicode #glitchtext #creativity',
      category: 'Free Creator Tools',
      img: `${BASE_URL}/tools/glitch-tiny-text-generator-og-2026.jpg`,
    },
    {
      title: 'Italics & Cursive Text Generator (10 Copy-Paste Styles, 2026)',
      url: `${BASE_URL}/tools/italics-cursive-text-generator`,
      desc: 'Free italics generator and cursive font generator with 10 clean Unicode styles, pinned favorites, and live Instagram, LinkedIn, and email preview. Zero sign-up. #typography #italics #cursive #instagramtips #productivity',
      category: 'Free Creator Tools',
      img: `${BASE_URL}/tools/italics-cursive-text-generator-og-2026.jpg`,
    },
    {
      title: 'Free Citation Generator: IEEE, AMA 11th, Chicago 17th & BibTeX',
      url: `${BASE_URL}/tools/citation-generator`,
      desc: 'Generate accurate IEEE, AMA, Chicago, APA 7th, and MLA 9th citations in one click with saved bibliography lists and .bib export. Zero login or ads blocking copy. #collegehacks #gradschool #thesis #studytips',
      category: 'Free Student Tools',
      img: `${BASE_URL}/tools/citation-generator-og-2026.jpg`,
    },
    {
      title: 'Reading Speed Test (Effective WPM, Quiz & RSVP Trainer)',
      url: `${BASE_URL}/tools/reading-speed-test`,
      desc: 'Measure your real Effective WPM with a built-in comprehension quiz and RSVP pacing trainer. Compare against 2026 adult reading benchmarks. #reading #speedreading #productivity #studytips #books',
      category: 'Free Productivity Tools',
      img: `${BASE_URL}/tools/reading-speed-test-og-2026.jpg`,
    },
    {
      title: 'Free Print Test Page (Color CMYK, B&W Grayscale & Nozzle Purge)',
      url: `${BASE_URL}/tools/print-test-page`,
      desc: 'Diagnose printer lines, blank pages, or missing ink colors in seconds with clean CMYK, grayscale, eco, and single-channel nozzle purge sheets. #printerfix #homeoffice #techhelp #productivity',
      category: 'Free Utility Tools',
      img: `${BASE_URL}/tools/print-test-page-og-2026.jpg`,
    },
    {
      title: 'Discord Font Generator (Markdown, Unicode & UTF-16 Meter)',
      url: `${BASE_URL}/tools/discord-font-generator`,
      desc: 'Create copy-paste Discord fonts, bold, italics, gothic, bubble, and code-block formatting with a live UTF-16 character counter. #discord #fonts #gaming #productivity',
      category: 'Free Creator Tools',
      img: `${BASE_URL}/tools/discord-font-generator-og-2026.jpg`,
    },
    {
      title: '34-Inch Ultrawide vs Dual 27-Inch Monitor Size Calculator (2026)',
      url: `${BASE_URL}/tools/ultrawide-vs-dual-monitor-calculator`,
      desc: 'Compare 34-inch ultrawide vs dual 27-inch monitors by desk width (48–72 in), +49% screen area, viewing distance, and clamp safety. #ultrawide #dualmonitor #desksetup #workspace #moderntrendsnow',
      category: 'Workspace Calculators',
      img: `${BASE_URL}/blog/ultrawide-vs-dual27-desk-fit-blueprint.png`,
    },
    {
      title: 'Standing Desk + Walking Pad Height Guide (2026 Setup)',
      url: `${BASE_URL}/blog/standing-desk-height-with-walking-pad-setup-guide`,
      desc: 'Calculate exact standing desk height with an under-desk walking pad (+4–6 inch deck offset) plus the +35 lb motor durability buffer rule. #walkingpad #standingdesk #wfh #ergonomics',
      category: 'Workspace Architecture',
      img: `${BASE_URL}/blog/standing-desk-walking-pad-height-diagram.png`,
    },
    {
      title: 'Ergonomic Office Chair & Footrest Height Calculator (2026 Posture Tool)',
      url: `${BASE_URL}/tools/chair-footrest-height-calculator`,
      desc: 'Calculate exact natural seat height, fixed 29-inch desk chair lift, required under-desk footrest elevation, and built-in retractable footrest vs floor platform fit. #officechair #ergonomics #footrest #desksetup #homeoffice',
      category: 'Workspace Calculators',
      img: `${BASE_URL}/blog/pin-office-chair-footrest-cheat-sheet.png`,
    },
    {
      title: '2026 ISO 9241-5 & ANSI/BIFMA Ergonomic Desk Height Benchmark Dataset',
      url: `${BASE_URL}/research/2026-ergonomic-desk-standards`,
      desc: 'Compare exact seated desk height, standing elevation, chair pan height, and 29-inch fixed desk wrist strain offsets from 5ft 0in to 6ft 4in (CC BY 4.0 CSV & JSON dataset). #ergonomics #desksetup #standingdesk #homeoffice',
      category: 'Workspace Ergonomics Research',
      img: `${BASE_URL}/blog/pin-ergonomic-desk-cheat-sheet.png`,
    },
    {
      title: 'Ergonomic Sitting & Standing Desk Height Chart 2026 + Calculator',
      url: `${BASE_URL}/tools/ergonomic-desk-height-calculator`,
      desc: 'Calculate exact sitting desk height, motorized standing desk preset, chair seat elevation, and monitor riser clearance using ISO 9241-5 ratios. #ergonomicdesk #desksetup #homeoffice #moderntrendsnow',
      category: 'Workspace Calculators',
      img: `${BASE_URL}/blog/ergonomic-desk-height-chart.png`,
    },
    {
      title: 'Dual Monitor Shelf vs Monitor Arm: Viewing Distance & Load Blueprint',
      url: `${BASE_URL}/tools/monitor-viewing-distance-calculator`,
      desc: 'Verify Retina optical distance and C-clamp desk arm safety on walnut, MDF, and honeycomb tops across 24 to 49-inch ultrawide monitors. #dualmonitor #desksetup #minimalistdesk #workspace',
      category: 'Workspace Calculators',
      img: `${BASE_URL}/blog/pin-dual-monitor-blueprint.png`,
    },
    {
      title: '5 Spatial Rules for a Clutter-Free Minimalist Desk Setup (2026 Planner)',
      url: `${BASE_URL}/tools/desk-mat-keyboard-fit-calculator`,
      desc: 'Plan desk width clearance across 40 to 72-inch desks combining 60%, 75%, TKL keyboards, vertical laptop docks, and XXL desk mats. #minimalistworkspace #deskmat #mechanicalkeyboard',
      category: 'Workspace Calculators',
      img: `${BASE_URL}/blog/pin-minimalist-desk-checklist.png`,
    },
    {
      title: 'Dynamic Standing Desk Cable Slack Calculator & Wire Routing Blueprint',
      url: `${BASE_URL}/tools/standing-desk-cable-slack-calculator`,
      desc: 'Calculate exact power cord travel drop, articulated magnetic spine vertebrae count, and 14 AWG surge specs for sit-stand desks. #standingdesk #cablemanagement #desksetup',
      category: 'Workspace Calculators',
      img: `${BASE_URL}/blog/cable-slack-architecture-diagram.png`,
    },
    {
      title: 'Workspace Engineering Calculators Hub (ISO 9241-5 & BIFMA Tools)',
      url: `${BASE_URL}/tools`,
      desc: '4 free browser-based workstation architecture calculators for desk height, monitor PPI viewing distance, XXL desk mat fit, and cable slack. #workspacesetup #productivitytools #deskgoals',
      category: 'Workspace Calculators',
      img: `${BASE_URL}/blog/monitor-distance-load-chart.png`,
    },
  ];

  const toolItemsXml = toolsAndResearch.map((item, idx) => {
    const pubDate = new Date(anchorTime - idx * 3600 * 1000 * 2).toUTCString();
    const asset = resolveImageMeta(item.img);
    const title = clampPinTitle(item.title);
    return `    <item>
      <title><![CDATA[${title}]]></title>
      <link>${item.url}</link>
      <guid isPermaLink="true">${item.url}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <description><![CDATA[${item.desc}]]></description>
      <enclosure url="${asset.url}" length="${asset.length}" type="${asset.type}" />
      <media:content url="${asset.url}" medium="image" type="${asset.type}" />
      <media:title><![CDATA[${title}]]></media:title>
    </item>`;
  }).join('\n');

  // 1. Authority Workspace Guides (newest first, with proper MIME detection & unclamped clean titles)
  const blogItemsXml = [...BLOG_POSTS].reverse().map((post, idx) => {
    const pubDate = new Date(new Date(post.publishedDate).getTime() || anchorTime - (idx + 8) * 3600 * 1000 * 24).toUTCString();
    const title = clampPinTitle(post.title.replace(/&/g, 'and'));
    const safeDesc = post.metaDescription.replace(/&/g, 'and');
    const asset = resolveImageMeta(post.coverImage);

    return `    <item>
      <title><![CDATA[${title}]]></title>
      <link>${BASE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${BASE_URL}/blog/${post.slug}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.category || 'Workspace Guide')}</category>
      <description><![CDATA[${safeDesc} Full engineering guide on Modern Trends Now. #desksetup #minimalistdesk #ergonomics #homeoffice]]></description>
      <enclosure url="${asset.url}" length="${asset.length}" type="${asset.type}" />
      <media:content url="${asset.url}" medium="image" type="${asset.type}" />
      <media:title><![CDATA[${title}]]></media:title>
    </item>`;
  }).join('\n');

  const lastBuildDate = new Date(anchorTime).toUTCString();
  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Modern Trends Now | Ergonomic Desk Tools &amp; Tech Guides</title>
    <link>${BASE_URL}</link>
    <description>Free browser-based productivity calculators, ergonomic desk height charts, and technical troubleshooting guides.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <ttl>60</ttl>
    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${toolItemsXml}
${blogItemsXml}
  </channel>
</rss>`;

  return new NextResponse(rssXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=1800, s-maxage=1800',
    },
  });
}
