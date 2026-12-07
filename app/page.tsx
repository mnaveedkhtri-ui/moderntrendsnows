import type { Metadata } from 'next';
import HomeClient from '../components/HomeClient';
import { PRODUCTS } from '../data/products';
import { getHomepageSchemas } from '../lib/structuredData';

export const metadata: Metadata = {
  title: 'Modern Trends Now | Ergonomic Desk Tools & Curated Gear',
  description:
    'Calculate exact standing desk height, chair footrest lift, and browse the top 1% ergonomic desk shelves, lighting, and minimalist gear.',
  alternates: {
    canonical: 'https://www.moderntrendsnow.store',
  },
};

export default function HomePage() {
  const homepageSchemas = getHomepageSchemas();

  return (
    <>
      {homepageSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <HomeClient products={PRODUCTS} />
    </>
  );
}
