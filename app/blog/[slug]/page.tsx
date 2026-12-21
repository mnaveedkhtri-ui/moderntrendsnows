import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, BlogPost } from '../../../data/blog-posts';
import { PRODUCTS, Product } from '../../../data/products';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import ShareButton from '../../../components/ShareButton';
import CableSlackCalculator from '../../../components/CableSlackCalculator';
import MaterialQuizSelector from '../../../components/MaterialQuizSelector';
import DeskHeightCalculatorWidget from '../../../components/DeskHeightCalculatorWidget';
import MonitorDistanceCalculatorWidget from '../../../components/MonitorDistanceCalculatorWidget';
import DeskMatFitCalculatorWidget from '../../../components/DeskMatFitCalculatorWidget';
import ChairFootrestCalculatorWidget from '../../../components/ChairFootrestCalculatorWidget';
import StepsToMilesCalculatorWidget from '../../../components/StepsToMilesCalculatorWidget';
import TypingSpeedTestWidget from '../../../components/TypingSpeedTestWidget';
import LumensToWattsCalculatorWidget from '../../../components/LumensToWattsCalculatorWidget';
import {
  Clock,
  Calendar,
  ChevronRight,
  Share2,
  ExternalLink,
  Star,
  CheckCircle2,
  ShieldCheck,
  Truck,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Sparkles,
} from 'lucide-react';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};

  const pageUrl = `https://www.moderntrendsnow.store/blog/${post.slug}`;

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: pageUrl,
      type: 'article',
      publishedTime: post.publishedDate,
      authors: [post.author.name],
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.coverImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.coverImage],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const pageUrl = `https://www.moderntrendsnow.store/blog/${post.slug}`;

  // Resolve featured products
  const resolvedProducts = post.featuredProducts.reduce<
    { product: Product; badge?: string; verdict: string }[]
  >((acc, fp) => {
    const prod = PRODUCTS.find((p) => p.id === fp.productId);
    if (prod) {
      acc.push({ product: prod, badge: fp.badge, verdict: fp.verdict });
    }
    return acc;
  }, []);

  // Related posts (honor relatedSlugs first, then rotate across topic cluster so all 9 guides get internal links)
  const explicitRelated = (post.relatedSlugs || [])
    .map((s) => BLOG_POSTS.find((p) => p.slug === s))
    .filter((p): p is BlogPost => Boolean(p && p.slug !== post.slug));
  const curIdx = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const rotatedFallback = [
    ...BLOG_POSTS.slice(curIdx + 1),
    ...BLOG_POSTS.slice(0, curIdx),
  ].filter((p) => p.slug !== post.slug && !explicitRelated.some((er) => er.slug === p.slug));
  const relatedPosts = [...explicitRelated, ...rotatedFallback].slice(0, 4);

  // Verified Wikidata Topic Entities for Semantic SEO
  const WIKIDATA_TOPICS: Record<string, { name: string; uri: string }[]> = {
    'ergonomic-desk-height-calculator-workspace-architecture-guide': [
      { name: 'Ergonomics', uri: 'https://www.wikidata.org/wiki/Q1750812' },
      { name: 'Standing desk', uri: 'https://www.wikidata.org/wiki/Q3416733' },
    ],
    'dual-monitor-desk-shelf-vs-monitor-arm-setup-blueprint': [
      { name: 'Computer monitor', uri: 'https://www.wikidata.org/wiki/Q5290' },
      { name: 'Ergonomics', uri: 'https://www.wikidata.org/wiki/Q1750812' },
    ],
    'standing-desk-cable-management-tray-guide': [
      { name: 'Cable management', uri: 'https://www.wikidata.org/wiki/Q3104537' },
      { name: 'Standing desk', uri: 'https://www.wikidata.org/wiki/Q3416733' },
    ],
    'under-desk-cable-management-steel-tray-vs-mesh-raceway-guide': [
      { name: 'Cable management', uri: 'https://www.wikidata.org/wiki/Q3104537' },
    ],
    'mechanical-keyboard-switch-types-acoustic-dampening-thock-guide': [
      { name: 'Mechanical keyboard', uri: 'https://www.wikidata.org/wiki/Q4292133' },
    ],
    'monitor-light-bar-vs-desk-lamp-eye-strain-optical-guide': [
      { name: 'Desk lamp', uri: 'https://www.wikidata.org/wiki/Q3216816' },
      { name: 'Computer monitor', uri: 'https://www.wikidata.org/wiki/Q5290' },
    ],
    'curved-monitor-screenbar-vs-flat-monitor-light-bar-guide': [
      { name: 'Desk lamp', uri: 'https://www.wikidata.org/wiki/Q3216816' },
      { name: 'Computer monitor', uri: 'https://www.wikidata.org/wiki/Q5290' },
    ],
    'anker-prime-tb5-docking-station-specs-display-guide': [
      { name: 'Thunderbolt (interface)', uri: 'https://www.wikidata.org/wiki/Q329003' },
      { name: 'Docking station', uri: 'https://www.wikidata.org/wiki/Q1233773' },
      { name: 'USB-C', uri: 'https://www.wikidata.org/wiki/Q52635267' },
    ],
    'can-you-run-on-a-walking-pad-speed-motor-guide': [
      { name: 'Exercise equipment', uri: 'https://www.wikidata.org/wiki/Q4462390' },
      { name: 'Standing desk', uri: 'https://www.wikidata.org/wiki/Q3416733' },
      { name: 'Ergonomics', uri: 'https://www.wikidata.org/wiki/Q1750812' },
    ],
    'how-to-lubricate-and-oil-a-walking-pad-guide': [
      { name: 'Polydimethylsiloxane', uri: 'https://www.wikidata.org/wiki/Q411955' },
      { name: 'Exercise equipment', uri: 'https://www.wikidata.org/wiki/Q4462390' },
    ],
    'can-you-use-a-walking-pad-on-carpet-guide': [
      { name: 'Exercise equipment', uri: 'https://www.wikidata.org/wiki/Q4462390' },
      { name: 'Standing desk', uri: 'https://www.wikidata.org/wiki/Q3416733' },
      { name: 'Ergonomics', uri: 'https://www.wikidata.org/wiki/Q1750812' },
    ],
    'how-to-clean-desk-mat-and-mousepad-guide': [
      { name: 'Computer mouse', uri: 'https://www.wikidata.org/wiki/Q7987' },
      { name: 'Ergonomics', uri: 'https://www.wikidata.org/wiki/Q1750812' },
    ],
    'good-cps-score-benchmarks-mouse-vs-spacebar-guide': [
      { name: 'Computer mouse', uri: 'https://www.wikidata.org/wiki/Q7987' },
      { name: 'Computer keyboard', uri: 'https://www.wikidata.org/wiki/Q250' },
      { name: 'Ergonomics', uri: 'https://www.wikidata.org/wiki/Q1750812' },
    ],
    'cable-management-box-vs-under-desk-tray-guide': [
      { name: 'Cable management', uri: 'https://www.wikidata.org/wiki/Q3104537' },
      { name: 'Electrical cable', uri: 'https://www.wikidata.org/wiki/Q188447' },
      { name: 'Ergonomics', uri: 'https://www.wikidata.org/wiki/Q1750812' },
    ],
    'pc-cable-management-guide': [
      { name: 'Cable management', uri: 'https://www.wikidata.org/wiki/Q3104537' },
      { name: 'Personal computer', uri: 'https://www.wikidata.org/wiki/Q16338' },
      { name: 'Power supply unit (computer)', uri: 'https://www.wikidata.org/wiki/Q212016' },
    ],
    'how-to-test-speaker-with-multimeter-and-blown-voice-coil-guide': [
      { name: 'Loudspeaker', uri: 'https://www.wikidata.org/wiki/Q570' },
      { name: 'Multimeter', uri: 'https://www.wikidata.org/wiki/Q189996' },
      { name: 'Electrical impedance', uri: 'https://www.wikidata.org/wiki/Q179043' },
    ],
    'invisible-character-discord-fortnite-roblox-ai-guide': [
      { name: 'Unicode', uri: 'https://www.wikidata.org/wiki/Q8819' },
      { name: 'Whitespace character', uri: 'https://www.wikidata.org/wiki/Q380876' },
      { name: 'Zero-width space', uri: 'https://www.wikidata.org/wiki/Q1054107' },
    ],
    'how-to-calculate-wattage-from-volts-amps-and-appliance-chart-guide': [
      { name: 'Watt', uri: 'https://www.wikidata.org/wiki/Q25236' },
      { name: 'Kilowatt hour', uri: 'https://www.wikidata.org/wiki/Q182098' },
      { name: 'Electric power', uri: 'https://www.wikidata.org/wiki/Q27137' },
    ],
    'ruler-drop-reaction-time-test-chart-and-human-benchmark-guide': [
      { name: 'Reaction time', uri: 'https://www.wikidata.org/wiki/Q192903' },
      { name: 'Millisecond', uri: 'https://www.wikidata.org/wiki/Q723733' },
      { name: 'Human', uri: 'https://www.wikidata.org/wiki/Q5' },
    ],
    'how-to-reset-bluetooth-headphones-all-brands-guide': [
      { name: 'Bluetooth', uri: 'https://www.wikidata.org/wiki/Q39531' },
      { name: 'Headphones', uri: 'https://www.wikidata.org/wiki/Q186819' },
      { name: 'Factory reset', uri: 'https://www.wikidata.org/wiki/Q1391378' },
    ],
    'how-to-fix-mouse-double-clicking-guide': [
      { name: 'Computer mouse', uri: 'https://www.wikidata.org/wiki/Q7987' },
      { name: 'Switch', uri: 'https://www.wikidata.org/wiki/Q140595' },
      { name: 'Ergonomics', uri: 'https://www.wikidata.org/wiki/Q1750812' },
    ],
  };

  const topicEntities = WIKIDATA_TOPICS[post.slug] || [
    { name: 'Ergonomics', uri: 'https://www.wikidata.org/wiki/Q1750812' },
  ];

  // Structured Data Schemas
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: [
      post.coverImage,
      ...(post.inArticleImages ? post.inArticleImages.map((img) => img.url) : []),
    ],
    datePublished: post.publishedDate,
    dateModified: post.updatedDate || post.publishedDate,
    keywords: post.focusKeywords?.join(', '),
    about: topicEntities.map((entity) => ({
      '@type': 'Thing',
      name: entity.name,
      sameAs: entity.uri,
    })),
    ...(post.externalReferences && post.externalReferences.length > 0
      ? {
          citation: post.externalReferences.map((ref) => ({
            '@type': 'CreativeWork',
            name: ref.title,
            url: ref.url,
          })),
        }
      : {}),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    author: {
      '@type': 'Person',
      name: post.author.name,
      jobTitle: post.author.role,
      url: 'https://www.moderntrendsnow.store/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Modern Trends Now',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.moderntrendsnow.store/brand-logo.png',
        width: 512,
        height: 512,
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.moderntrendsnow.store',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Field Guides',
        item: 'https://www.moderntrendsnow.store/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const imageGallerySchema = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: `${post.title} - Visual Architecture and Diagrams`,
    url: pageUrl,
    image: [
      {
        '@type': 'ImageObject',
        contentUrl: post.coverImage,
        name: post.coverImageAlt,
        description: post.coverImageAlt,
        width: 1200,
        height: 630,
        author: {
          '@type': 'Person',
          name: post.author.name,
        },
      },
      ...(post.inArticleImages ? post.inArticleImages.map((img) => ({
        '@type': 'ImageObject',
        contentUrl: img.url,
        name: img.alt,
        description: img.caption,
        width: img.width,
        height: img.height,
        author: {
          '@type': 'Person',
          name: post.author.name,
        },
      })) : []),
    ],
  };

  const howToSchema = (post.slug === 'standing-desk-cable-management-tray-guide' || post.slug === 'under-desk-cable-management-steel-tray-vs-mesh-raceway-guide') ? {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Route Standing Desk Cables with Zero Slack and Zero Motor Strain',
    description: 'A 60-minute engineering procedure to wire a motorized sit-stand desk using an under-desk cable management tray and articulated magnetic spine.',
    totalTime: 'PT60M',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: '35',
    },
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Elevate Desk to Full Height',
        text: 'Raise your motorized desk to its absolute maximum standing height limit (typically 48 inches) before measuring or cutting cords.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Mount Under-Desk Tray Beneath Rear Center',
        text: 'Fasten a heavy steel wire-mesh cable tray into pre-drilled pilot holes at least 2 inches inward from the rear edge.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Secure Surge Protector Power Hub',
        text: 'Fasten a 2100+ Joules surge protector inside the tray using hook-and-loop straps so all peripheral cords travel with the desktop.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Route Display and Compute Power Inward',
        text: 'Plug monitor transformers and laptop docks directly into the under-desk strip, coiling excess length into 4-inch loops.',
      },
      {
        '@type': 'HowToStep',
        position: 5,
        name: 'Install Articulated Magnetic Cable Spine',
        text: 'Feed the main power lead and ethernet cable through separate quad-channels of an articulated spine attached to the steel desk leg.',
      },
      {
        '@type': 'HowToStep',
        position: 6,
        name: 'Perform Motor Elevation Verification',
        text: 'Run the workstation through 3 complete sit-to-stand height cycles to confirm zero cord tension or pinch points.',
      },
    ],
  } : post.slug === 'how-to-lubricate-and-oil-a-walking-pad-guide' ? {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Lubricate and Oil a Walking Pad Safely (6-Step Protocol)',
    description: 'Step-by-step maintenance guide for lubricating an under-desk walking pad belt with 5 to 10 mL of 100% pure silicone oil every 30 to 40 walking hours.',
    totalTime: 'PT5M',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: '12',
    },
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Power Off and Unplug Completely',
        text: 'Flip the main rocker switch off and pull the AC power cord out of the wall outlet before touching underneath the running belt.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Perform the Finger Dryness Test',
        text: 'Slide clean fingers gently 4 to 5 inches beneath the center third of the belt. If the wooden deck feels dry or chalky rather than faintly slick, apply silicone oil.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Verify Oil Fill Port vs Direct Deck Access',
        text: 'Check whether your walking pad includes a dedicated side oil reservoir port; otherwise attach a stiff 8-inch applicator tube to 100% polydimethylsiloxane silicone oil.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Apply 5 to 10 mL in a Thin Zig-Zag Line',
        text: 'Lift each belt edge slightly and apply a controlled 5 to 10 mL total zig-zag line along the center running board without flooding the belt.',
      },
      {
        '@type': 'HowToStep',
        position: 5,
        name: 'Run the Walking Pad Empty for 3 Minutes',
        text: 'Plug back in and run the belt unloaded at 1.0 to 1.8 mph for 3 minutes so the rollers distribute the silicone evenly.',
      },
      {
        '@type': 'HowToStep',
        position: 6,
        name: 'Blot Stray Droplets and Vacuum Motor Vents',
        text: 'Wipe away any excess silicone near side rails with a microfiber cloth and vacuum lint around the front motor cowling before walking.',
      },
    ],
  } : post.slug === 'how-to-clean-desk-mat-and-mousepad-guide' ? {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Deep Clean a Cloth Desk Mat and Extended Mousepad Safely',
    description: 'Step-by-step cool water hand wash protocol to lift skin oils and dust from desk mats without warping rubber backing or peeling leather.',
    totalTime: 'PT15M',
    tool: [
      { '@type': 'HowToTool', name: 'Soft microfiber cleaning cloths (2x)' },
      { '@type': 'HowToTool', name: 'Dry cotton bath towels' },
    ],
    supply: [
      { '@type': 'HowToSupply', name: 'Mild clear liquid dish soap (2 to 3 drops)' },
      { '@type': 'HowToSupply', name: 'Cool or lukewarm water under 85 F (30 C)' },
    ],
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Dry Dust and Lint Sweep First',
        text: 'Run a sticky lint roller or dry microfiber towel across the entire mat to lift loose crumbs, dust, and hair before wetting.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Prepare a Cool Soapy Bath Under 85 F',
        text: 'Lay cloth pads flat in cool or lukewarm water mixed with two drops of mild dish soap. Keep leather, wool felt, and RGB mats out of submerged water.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Gently Wipe With a Soft Microfiber Cloth',
        text: 'Let soak for 10 minutes, then glide a wet microfiber cloth in gentle circles over oily mouse and wrist zones without scrubbing stitched edges.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Rinse Thoroughly With Cool Water',
        text: 'Flush both sides with cool water while pressing flat until zero detergent suds remain inside the foam layer.',
      },
      {
        '@type': 'HowToStep',
        position: 5,
        name: 'Towel Press and Air Dry Flat for 12 to 24 Hours',
        text: 'Sandwich the mat between dry cotton towels to blot water without twisting or wringing, then air dry flat away from direct heat or sunlight.',
      },
    ],
  } : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGallerySchema) }}
      />
      {post.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {howToSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />
      )}

      <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 selection:bg-amber-400 selection:text-black">
        {/* Main Navbar */}
        <Navbar />

        <main className="flex-1">
          {/* Breadcrumb Path */}
          <div className="border-b border-white/10 bg-[#05070d]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5">
              <nav className="flex items-center gap-1.5 sm:gap-2 text-xs font-mono text-slate-400 overflow-hidden">
                <Link href="/" className="hover:text-white transition shrink-0">Home</Link>
                <ChevronRight className="h-3 w-3 text-slate-600 shrink-0" />
                <Link href="/blog" className="hover:text-white transition shrink-0 whitespace-nowrap">Field Guides</Link>
                <ChevronRight className="h-3 w-3 text-slate-600 shrink-0" />
                <span className="text-amber-400 font-bold truncate min-w-0">{post.title}</span>
              </nav>
            </div>
          </div>

          {/* Article Header & Byline */}
          <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-16">
            
            <header className="max-w-4xl mx-auto text-left mb-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-mono font-bold text-amber-300 mb-4">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span>{post.category}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.15] mb-5">
                {post.title}
              </h1>

              <p className="text-base sm:text-xl text-slate-300 font-light leading-relaxed mb-6">
                {post.tagline}
              </p>

              {/* Author and Date Strip */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-amber-400 relative">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm">{post.author.name}</div>
                    <div className="text-[11px] text-slate-400">{post.author.role}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-amber-400" />
                    <span>Published {post.publishedDate}</span>
                  </span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-amber-400" />
                    <span>{post.readTime}</span>
                  </span>
                </div>
              </div>
            </header>

            {/* Main Visual Image */}
            <div className="max-w-5xl mx-auto relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-slate-900 border border-white/10 mb-12 shadow-2xl">
              <Image
                src={post.coverImage}
                alt={post.coverImageAlt}
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Grid Layout: Main Body Content + Sticky Table of Contents */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto text-left">
              
              {/* Left / Center: Main Text (8 Cols) */}
              <div className="lg:col-span-8 min-w-0">
                <div
                  className="blog-prose prose prose-invert prose-amber max-w-none text-slate-300"
                  dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                />

                {/* Interactive Dynamic Calculator Tools */}
                {(post.slug === 'ergonomic-desk-height-calculator-workspace-architecture-guide' ||
                  post.slug === 'standing-desk-height-with-walking-pad-setup-guide' ||
                  post.slug === 'can-you-run-on-a-walking-pad-speed-motor-guide' ||
                  post.slug === 'can-you-use-a-walking-pad-on-carpet-guide') && <DeskHeightCalculatorWidget />}
                {(post.slug === 'dual-monitor-desk-shelf-vs-monitor-arm-setup-blueprint' ||
                  post.slug === 'anker-prime-tb5-docking-station-specs-display-guide') && <MonitorDistanceCalculatorWidget />}
                {post.slug === 'mechanical-keyboard-switch-types-acoustic-dampening-thock-guide' && (
                  <>
                    <TypingSpeedTestWidget />
                    <DeskMatFitCalculatorWidget />
                  </>
                )}
                {post.slug === 'office-chair-with-footrest-ergonomic-guide' && <ChairFootrestCalculatorWidget />}
                {(post.slug === 'standing-desk-cable-management-tray-guide' || post.slug === 'under-desk-cable-management-steel-tray-vs-mesh-raceway-guide') && <CableSlackCalculator />}
                {(post.slug === 'standing-desk-height-with-walking-pad-setup-guide' ||
                  post.slug === 'can-you-run-on-a-walking-pad-speed-motor-guide') && <StepsToMilesCalculatorWidget />}
                {(post.slug === 'monitor-light-bar-vs-desk-lamp-eye-strain-optical-guide' ||
                  post.slug === 'curved-monitor-screenbar-vs-flat-monitor-light-bar-guide') && <LumensToWattsCalculatorWidget />}
                {post.slug === 'leather-vs-suede-desk-mat-material-comparison-guide' && <MaterialQuizSelector />}

                {/* Editorial Testing & E-E-A-T Rigor Badge */}
                <div className="mt-10 p-5 rounded-2xl border border-amber-400/30 bg-amber-400/05 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                        MODERN TRENDS LAB &bull; INDEPENDENT ENGINEERING SYNTHESIS
                      </div>
                      <p className="text-xs text-slate-300 font-light mt-0.5">
                        Benchmarked against ISO 9241-5, ANSI/BIFMA G1, and IES RP-1 lighting and ergonomic engineering standards.
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 font-mono text-[10px] text-emerald-400 font-bold uppercase">
                    Standards Verified
                  </span>
                </div>

                {/* Author E-E-A-T Box */}
                <div className="mt-12 p-6 rounded-2xl border border-white/10 bg-[#0c0f18] flex flex-col sm:flex-row items-center sm:items-start gap-5 text-left">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden bg-slate-900 border-2 border-amber-400 shrink-0 shadow-lg">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-2">
                      <span className="text-sm font-bold text-white font-mono">{post.author.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-bold">
                        Verified Curator
                      </span>
                    </div>
                    <div className="text-xs text-amber-400 font-mono">{post.author.role}</div>
                    <p className="text-xs text-slate-300 font-light leading-relaxed pt-1">
                      Researches biomechanics, optical lux physics, and architectural desktop ergonomics. Founder of Modern Trends Now and passionate advocate for clutter-free creative workspaces.
                    </p>
                    <div className="pt-2 flex items-center justify-center sm:justify-start gap-4 text-xs font-mono text-slate-400">
                      <Link href="/about" className="hover:text-amber-400 transition underline">
                        Full Editorial Bio &rarr;
                      </Link>
                      <Link href="/contact" className="hover:text-amber-400 transition underline">
                        Contact Author
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Embedded Featured Products Showcase */}
                {resolvedProducts.length > 0 && (
                  <div id="curated-anchors" className="mt-14 pt-8 border-t border-white/10 space-y-6 scroll-mt-24">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Lab Tested Hardware Anchors</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {resolvedProducts.map(({ product, badge, verdict }) => {
                        const discount = Math.round(
                          ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
                        );
                        return (
                          <div
                            key={product.id}
                            className="rounded-2xl border border-white/10 bg-[#0d101b] p-4 flex flex-col justify-between hover:border-amber-400/40 transition shadow-lg"
                          >
                            <div>
                              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 mb-3 border border-white/5">
                                <Image
                                  src={product.imageUrl}
                                  alt={product.title}
                                  fill
                                  className="object-cover"
                                />
                                {badge && (
                                  <span className="absolute top-2 left-2 rounded bg-amber-400 text-slate-950 font-black text-[9px] px-2 py-0.5 uppercase tracking-wider font-mono">
                                    {badge}
                                  </span>
                                )}
                              </div>

                              <span className="text-[10px] font-mono text-amber-400 font-bold uppercase block mb-1">
                                {product.category}
                              </span>

                              <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-1 mb-1">
                                {product.title}
                              </h4>

                              <p className="text-[11px] text-slate-300 leading-relaxed italic mb-3">
                                &ldquo;{verdict}&rdquo;
                              </p>

                              <div className="flex items-baseline gap-2 mb-3">
                                <span className="text-base font-black text-white font-mono">${product.price.toFixed(2)}</span>
                                <span className="text-xs text-slate-500 line-through font-mono">${product.compareAtPrice.toFixed(2)}</span>
                                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded ml-auto">
                                  Save {discount}%
                                </span>
                              </div>
                            </div>

                            <a
                              href={product.amazonUrl}
                              target="_blank"
                              rel="nofollow sponsored noopener noreferrer"
                              className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 py-2.5 text-xs font-black text-slate-950 transition active:scale-95"
                            >
                              <span>View on Amazon Prime</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* FAQ Section */}
                {post.faqs.length > 0 && (
                  <section id="expert-faq" className="mt-14 pt-8 border-t border-white/10 space-y-4 scroll-mt-24">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                      <HelpCircle className="h-3.5 w-3.5 text-amber-400" />
                      <span>Frequently Asked Questions</span>
                    </div>

                    <h3 className="text-2xl font-black text-white mb-4">
                      Expert Architectural Q&amp;A
                    </h3>

                    <div className="space-y-3">
                      {post.faqs.map((faq, i) => (
                        <div
                          key={i}
                          className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10"
                        >
                          <h4 className="font-bold text-white text-sm sm:text-base mb-2">
                            {faq.question}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Authoritative Citations & Standards (E-E-A-T) */}
                {post.externalReferences && post.externalReferences.length > 0 && (
                  <section className="mt-14 pt-8 border-t border-white/10 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                      <BookOpen className="h-3.5 w-3.5 text-amber-400" />
                      <span>Academic Standards &amp; Regulatory Citations (E-E-A-T)</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
                      Official Literature &amp; Benchmarks
                    </h3>

                    <p className="text-xs text-slate-400 leading-relaxed font-light mb-4">
                      Modern Trends Now architectural guides are synthesized from verified industrial standards, peer-reviewed ergonomic datasets, and international regulatory testing frameworks.
                    </p>

                    <div className="space-y-3">
                      {post.externalReferences.map((ref, i) => (
                        <a
                          key={i}
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start justify-between gap-4 p-4 rounded-xl border border-white/10 bg-[#0c0f18] hover:border-amber-400/40 hover:bg-[#121624] transition group"
                        >
                          <div>
                            <span className="text-[10px] font-mono text-amber-400 font-bold uppercase block mb-0.5">
                              {ref.institution}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white transition">
                              {ref.title}
                            </span>
                          </div>
                          <ExternalLink className="h-4 w-4 text-slate-500 group-hover:text-amber-400 transition shrink-0 mt-0.5" />
                        </a>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* Right: Sticky Sidebar (4 Cols) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Table of Contents */}
                <div className="sticky top-24 rounded-2xl border border-white/10 bg-[#0c0f18] p-5 shadow-xl">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block mb-3">
                    Table of Contents
                  </span>

                  <nav className="space-y-2 text-xs font-mono">
                    {post.tableOfContents.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="block text-slate-400 hover:text-white transition py-1 border-l-2 border-transparent hover:border-amber-400 pl-2.5"
                      >
                        {item.title}
                      </a>
                    ))}
                  </nav>

                  {/* Share Box */}
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-2">
                      Share Research
                    </span>
                    <ShareButton url={pageUrl} />
                  </div>

                  {/* Quick Calculators & Setup Studio CTA */}
                  <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-400/20 text-left space-y-3">
                    <div>
                      <div className="text-[11px] font-mono text-emerald-400 font-bold mb-1">
                        Free Engineering Calculators
                      </div>
                      <p className="text-xs text-slate-300 mb-2 font-light">
                        Model exact desk height, monitor load, mat sizing, and standing cable slack.
                      </p>
                      <Link
                        href="/tools"
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-emerald-300 hover:text-emerald-200"
                      >
                        <span>Open All 11 Desk Calculators</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <div className="pt-3 border-t border-white/10">
                      <div className="text-[11px] font-mono text-amber-400 font-bold mb-1">
                        Interactive Studio
                      </div>
                      <Link
                        href="/#setup-builder"
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-white hover:text-amber-300"
                      >
                        <span>Launch 3-Piece Setup Studio</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Related Research Guides */}
            {relatedPosts.length > 0 && (
              <div className="mt-20 pt-10 border-t border-white/10 max-w-6xl mx-auto text-left">
                <h3 className="text-xl sm:text-2xl font-black text-white mb-6">
                  Continue Reading Field Guides
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {relatedPosts.map((rp) => (
                    <Link
                      key={rp.slug}
                      href={`/blog/${rp.slug}`}
                      className="group flex gap-4 p-4 rounded-2xl border border-white/10 bg-[#0c0f18] hover:border-amber-400/40 hover:bg-[#101422] transition shadow-md"
                    >
                      <div className="relative w-28 h-20 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-white/5">
                        <Image
                          src={rp.coverImage}
                          alt={rp.coverImageAlt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-mono text-amber-400 uppercase font-bold">
                            {rp.category}
                          </span>
                          <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300 transition line-clamp-2 leading-snug">
                            {rp.title}
                          </h4>
                        </div>
                        <div className="text-[10px] font-mono text-slate-500">
                          {rp.readTime}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </article>
        </main>

        <Footer />
      </div>
    </>
  );
}
