import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import HomeAboutTeaser from '../components/HomeAboutTeaser';
import Highlights from '../components/Highlights';
import Legacy from '../components/Legacy';
import Partners from '../components/Partners';
import SocialWall from '../components/SocialWall';
import { SUMMIT_META } from '../constants';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Stats />
      <HomeAboutTeaser />
      <Highlights limit={3} />
      <Legacy />
      <Partners showCollaborators={true} />
      <SocialWall />

      {/* Final Architectural Tricolor CTA */}
      <section className="bg-navy-deep dark:bg-[#0B1A4A] text-white relative overflow-hidden">
        <div className="tricolor-bar h-1.5 w-full" />
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundSize: '40px 40px',
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
          }}
        />
        <div className="relative z-10 max-w-4xl 2xl:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 text-center">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-5">
            Ready to Build What&apos;s Next?
          </h2>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto mb-9 leading-relaxed">
            Join 100+ founders, venture investors, and ecosystem builders at{' '}
            {SUMMIT_META.title} in Bengaluru.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/register"
              className="btn-tactile inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-saffron-600 hover:bg-saffron-500 text-white font-semibold text-base shadow-ember-sm"
            >
              <span>Registration Opening Soon</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/sponsorship"
              className="btn-tactile inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/25 hover:border-indiaGreen-500 dark:hover:border-emerald-400 text-white font-semibold text-base"
            >
              <span>Partner With Us</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
