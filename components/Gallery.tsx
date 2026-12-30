import React, { useMemo } from 'react';
import { GALLERY_IMAGES } from '../constants';
import Masonry, { MasonryItem } from './Masonry';

const GALLERY_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/gallery/g1.webp': { width: 1400, height: 1050 },
  '/images/gallery/g2.webp': { width: 1400, height: 1866 },
  '/images/gallery/g3.webp': { width: 1400, height: 1866 },
  '/images/gallery/g4.webp': { width: 1400, height: 1867 },
  '/images/gallery/g5.webp': { width: 1400, height: 1867 },
  '/images/gallery/g6.webp': { width: 1400, height: 1050 },
  '/images/gallery/g7.webp': { width: 1400, height: 1050 },
  '/images/gallery/g8.webp': { width: 1400, height: 1867 },
  '/images/gallery/g9.webp': { width: 1400, height: 1867 },
  '/images/gallery/g10.webp': { width: 1400, height: 1867 },
  '/images/gallery/g11.webp': { width: 1400, height: 1867 },
  '/images/gallery/g12.webp': { width: 1400, height: 1050 },
  '/images/gallery/g13.webp': { width: 1400, height: 1867 },
  '/images/gallery/g14.webp': { width: 1400, height: 1050 },
  '/images/gallery/g15.webp': { width: 1400, height: 1050 },
  '/images/gallery/g16.webp': { width: 1400, height: 1867 },
};

const BLS_2026_GLIMPSES: MasonryItem[] = [
  {
    id: 'bls2026-1',
    img: '/images/gallery/bls-2026/01-welcome-dance.jpg',
    width: 1600,
    height: 900,
    title: 'Inaugural Cultural Welcome',
    description: 'Two classical Bharatanatyam dancers on stage welcoming Bharat LEAD Summit 2026',
    alt: 'Two classical Bharatanatyam dancers on stage welcoming Bharat LEAD Summit 2026',
  },
  {
    id: 'bls2026-2',
    img: '/images/gallery/bls-2026/02-inaugural-dais.jpg',
    width: 1200,
    height: 1600,
    title: 'Inaugural Dais',
    description: 'Inaugural dais with dignitaries at RMC Council Hall',
    alt: 'Inaugural dais with dignitaries at RMC Council Hall',
  },
  {
    id: 'bls2026-3',
    img: '/images/gallery/bls-2026/03-keynote-address.jpg',
    width: 1200,
    height: 1600,
    title: 'Leadership Address',
    description: 'Prof. (Dr.) K. M. Sharath Kumar delivering address at the podium',
    alt: 'Prof. (Dr.) K. M. Sharath Kumar delivering address at the podium',
  },
  {
    id: 'bls2026-4',
    img: '/images/gallery/bls-2026/04-sapling-exchange.jpg',
    width: 900,
    height: 1600,
    title: 'Green Welcome Gesture',
    description: 'Dr. C. N. Manjunath and Prof. (Dr.) K. M. Sharath Kumar exchanging a sapling on stage',
    alt: 'Dr. C. N. Manjunath and Prof. (Dr.) K. M. Sharath Kumar exchanging a sapling on stage',
  },
  {
    id: 'bls2026-5',
    img: '/images/gallery/bls-2026/05-deeptech-panel.jpg',
    width: 1600,
    height: 1200,
    title: 'Deep-Tech Leadership Panel',
    description: "Panel discussion: 'Leading the Deep-Tech Revolution: Startups and Leadership for a New Bharat'",
    alt: "Panel discussion: 'Leading the Deep-Tech Revolution: Startups and Leadership for a New Bharat'",
  },
  {
    id: 'bls2026-6',
    img: '/images/gallery/bls-2026/06-fireside-chat.jpg',
    width: 1600,
    height: 900,
    title: 'Viksit Bharat 2047 Fireside Chat',
    description: "Fireside Chat: 'Leadership for Sustainable Innovation and Entrepreneurship: Pathways to Viksit Bharat 2047'",
    alt: "Fireside Chat: 'Leadership for Sustainable Innovation and Entrepreneurship: Pathways to Viksit Bharat 2047'",
  },
  {
    id: 'bls2026-7',
    img: '/images/gallery/bls-2026/07-classical-dance.jpg',
    width: 900,
    height: 1600,
    title: 'Classical Dance Showcase',
    description: 'Solo classical dance performance on stage',
    alt: 'Solo classical dance performance on stage',
  },
  {
    id: 'bls2026-8',
    img: '/images/gallery/bls-2026/08-sapling-presentation.jpg',
    width: 1200,
    height: 1600,
    title: 'Felicitation on Stage',
    description: 'Prof. (Dr.) Nimisha K M presenting a sapling to the classical dancer',
    alt: 'Prof. (Dr.) Nimisha K M presenting a sapling to the classical dancer',
  },
  {
    id: 'bls2026-9',
    img: '/images/gallery/bls-2026/09-council-hall-delegates.jpg',
    width: 1600,
    height: 1200,
    title: 'Council Hall Assembly',
    description: 'Delegates and dignitaries standing in the RMC Council Hall',
    alt: 'Delegates and dignitaries standing in the RMC Council Hall',
  },
  {
    id: 'bls2026-10',
    img: '/images/gallery/bls-2026/10-campus-group-photo.jpg',
    width: 1600,
    height: 1200,
    title: 'BLS 2026 Community',
    description: 'Full group photo of dignitaries, faculty, and students on the campus steps',
    alt: 'Full group photo of dignitaries, faculty, and students on the campus steps',
  },
];

const Gallery: React.FC = () => {
  const archiveItems: MasonryItem[] = useMemo(
    () =>
      GALLERY_IMAGES.map((img, idx) => {
        const dims = GALLERY_DIMENSIONS[img.src] ?? { width: 1400, height: 1050 };
        return {
          id: `archive-${idx + 1}`,
          img: img.src,
          width: dims.width,
          height: dims.height,
          title: img.alt,
          alt: img.alt,
        };
      }),
    []
  );

  return (
    <>
      <section id="gallery" className="py-16 md:py-24 bg-canvas border-b border-hairline">
        <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
                Summit Archive &amp; Moments
              </h2>
              <p className="text-ink-secondary text-base mt-2 max-w-2xl">
                Highlights from keynotes, founder panels, Startup Expo showcases, and delegate dialogues at RUAS.
              </p>
            </div>
            <span className="font-mono-code text-xs text-saffron-600 dark:text-saffron-400 font-semibold uppercase tracking-wider">
              {archiveItems.length} Frames
            </span>
          </div>

          <Masonry
            items={archiveItems}
            columnWidth={260}
            gap={14}
            radius={12}
            animateFrom="bottom"
            hoverEffect="zoom"
            captions="hover"
            lightbox
            draggable={false}
            autoDrift
            driftSpeed={24}
            driftHeight={580}
          />
        </div>
      </section>

      <section id="glimpses-bls-2026" className="py-16 md:py-24 bg-surface border-b border-hairline">
        <div className="max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[2000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink">
                Glimpses of BLS 2026
              </h2>
              <p className="text-ink-secondary text-base mt-2 max-w-2xl">
                Memorable moments from Bharat LEAD Summit 2026 at the RMC Council Hall, Ramaiah University of Applied Sciences.
              </p>
            </div>
            <span className="font-mono-code text-xs text-saffron-600 dark:text-saffron-400 font-semibold uppercase tracking-wider">
              {BLS_2026_GLIMPSES.length} Frames
            </span>
          </div>

          <Masonry
            items={BLS_2026_GLIMPSES}
            columnWidth={320}
            gap={14}
            radius={12}
            animateFrom="bottom"
            hoverEffect="zoom"
            captions="hover"
            lightbox
            draggable={false}
            autoDrift
            driftSpeed={22}
            driftHeight={520}
          />
        </div>
      </section>
    </>
  );
};

export default Gallery;
