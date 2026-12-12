'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, MapPin, Recycle, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { RACE_SIGNUP_URL } from '@/lib/constants';

export default function RaceForRecyclingCallout() {
  return (
    <section className="py-24 bg-deep-ocean text-white relative overflow-hidden" id="race-callout">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Event Story (6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-semibold uppercase tracking-widest text-sky-renewal">
              Signature Annual Campaign
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-poppins text-white tracking-tight leading-[1.15]">
              Race for{' '}
              <span className="font-script text-earth-coral font-normal text-4xl sm:text-6xl lg:text-7xl lowercase inline-block mx-1">
                recycling
              </span>{' '}
              5K &amp; Eco-Expo
            </h2>

            <p className="text-base sm:text-lg text-sand-beige/90 leading-relaxed max-w-xl">
              Turn your athletic miles into circular community infrastructure. Join runners, families, and eco-advocates at Fair Park for our 5K road race, 1-mile fun run/walk, or virtual challenge.
            </p>

            {/* Clean Event Detail Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 space-y-1">
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-sky-renewal font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Date</span>
                </div>
                <div className="text-sm font-bold text-white font-poppins">April 17, 2027</div>
              </div>

              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 space-y-1">
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-sky-renewal font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Location</span>
                </div>
                <div className="text-sm font-bold text-white font-poppins">Fair Park • Dallas</div>
              </div>

              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 space-y-1">
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-sky-renewal font-medium">
                  <Recycle className="w-3.5 h-3.5" />
                  <span>Tagline</span>
                </div>
                <div className="text-sm font-bold text-white font-poppins">5K for the Planet</div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/race-for-recycling-5k"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/60 hover:border-white hover:bg-white hover:text-earth-dark text-white font-bold text-xs uppercase tracking-wider transition shadow-sm"
              >
                <span>View All Sponsorship Packages ($500 - $10k)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: EarthShare Signature Yellow-Outlined Stat Frame & RunSignup CTA (6 Cols) */}
          <div className="lg:col-span-6">
            <div className="border-2 border-earth-yellow rounded-2xl p-8 sm:p-10 bg-deep-ocean/80 backdrop-blur-md shadow-2xl space-y-6">
              
              {/* Stat Highlight inside Yellow Frame (EarthShare exact motif) */}
              <div className="border-b border-white/20 pb-6 space-y-1">
                <div className="text-xs uppercase tracking-widest text-sky-renewal font-semibold">
                  Official Race Registration
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-script text-earth-yellow text-5xl sm:text-6xl font-bold leading-none">
                    15+ Tons
                  </span>
                  <span className="text-sm text-sand-beige font-medium">
                    Recycled Polymers to Date
                  </span>
                </div>
              </div>

              {/* Official RunSignup Registration Details */}
              <div className="space-y-4">
                <h3 className="text-2xl font-extrabold font-poppins text-white">
                  Sign Up on RunSignup
                </h3>
                <p className="text-sm text-sand-beige/90 leading-relaxed">
                  Official registration for the <strong>Race for Recycling: 5K for the Planet</strong> is hosted through RunSignup. Choose your event distance and reserve your spot today:
                </p>

                <ul className="space-y-2.5 text-sm text-white/95 pt-1">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-earth-yellow flex-shrink-0" />
                    <span>5K Road Race (Timed Run / Walk)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-earth-yellow flex-shrink-0" />
                    <span>1-Mile Family Fun Run &amp; Walk</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-earth-yellow flex-shrink-0" />
                    <span>Virtual Race Option (Participate Anywhere)</span>
                  </li>
                </ul>

                <div className="pt-3">
                  <a
                    href={RACE_SIGNUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-6 rounded-md bg-earth-yellow hover:bg-[#FFE033] text-earth-dark font-bold text-sm uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>Register Now on RunSignup</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="text-center text-xs text-sand-beige/70 pt-1">
                100% of proceeds fund local plastic micro-hubs &amp; student buddy benches.
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
