'use client';

import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, ExternalLink, Calendar, MapPin, Trophy } from 'lucide-react';
import { RACE_SIGNUP_URL } from '@/lib/constants';

export default function SponsorPledgeForm() {
  const [activeMode, setActiveMode] = useState<'sponsor' | 'runner'>('sponsor');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    sponsorshipTier: 'Gold Sponsor — $5,000 (Two Available • 10 Entries)',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 bg-deep-ocean text-white relative overflow-hidden" id="sponsor-pledge-form">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Vision & Contact (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-semibold uppercase tracking-widest text-sky-renewal">
              Official Commitment Form
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold font-poppins text-white tracking-tight leading-[1.15]">
              Secure{' '}
              <span className="font-script text-earth-coral font-normal text-4xl sm:text-6xl lowercase inline-block">
                your
              </span>{' '}
              Sponsorship or Race Entry
            </h2>

            <p className="text-base sm:text-lg text-sand-beige/90 leading-relaxed">
              Partner with Circles of Change to showcase your brand’s commitment to healthy communities and circular sustainability.
            </p>

            {/* Direct Contact Info */}
            <div className="p-6 rounded-2xl bg-white/10 border border-white/15 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-earth-yellow">
                Sponsorship Inquiries
              </div>
              <div className="text-sm font-semibold text-white space-y-1">
                <div className="text-base font-bold text-white font-poppins">Sherry Lambe</div>
                <div className="text-sand-beige/90">Circles of Change</div>
                <div className="text-sand-beige/90">
                  Email:{' '}
                  <a href="mailto:slambe@circlesofchange.net" className="text-earth-yellow hover:underline">
                    slambe@circlesofchange.net
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: EarthShare Yellow-Outlined Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="border-2 border-earth-yellow rounded-2xl p-8 sm:p-10 bg-deep-ocean/90 backdrop-blur-md shadow-2xl space-y-6">

              {/* Form Mode Toggle */}
              <div className="flex items-center gap-2 border-b border-white/20 pb-4">
                <button
                  type="button"
                  onClick={() => { setActiveMode('sponsor'); setSubmitted(false); }}
                  className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeMode === 'sponsor'
                      ? 'bg-earth-yellow text-earth-dark'
                      : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                >
                  Corporate / Sponsor Pledge
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveMode('runner'); setSubmitted(false); }}
                  className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${activeMode === 'runner'
                      ? 'bg-earth-yellow text-earth-dark'
                      : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                >
                  Individual Runner Entry
                </button>
              </div>

              {submitted && activeMode === 'sponsor' ? (
                <div className="p-8 rounded-xl bg-white text-earth-dark text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-impact-green text-white mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-2xl font-bold font-poppins text-earth-dark">
                    Sponsorship Pledge Received!
                  </h4>
                  <p className="text-sm text-charcoal-ink/80 leading-relaxed max-w-md mx-auto">
                    Thank you, {formData.contactName || formData.companyName}. Our race coordinator will contact you at {formData.email} to confirm logo deliverables, signage specs, and complimentary runner promo codes.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-earth-teal underline pt-2 cursor-pointer"
                  >
                    Submit another form
                  </button>
                </div>
              ) : activeMode === 'sponsor' ? (
                /* Sponsor Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-1">
                        Company / Organization Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="Apex Environmental Solutions"
                        className="w-full px-3.5 py-2.5 rounded-md bg-white text-earth-dark text-sm placeholder-charcoal-ink/50 focus:outline-none focus:ring-2 focus:ring-earth-yellow"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-1">
                        Contact Person
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                        placeholder="Jordan Miller"
                        className="w-full px-3.5 py-2.5 rounded-md bg-white text-earth-dark text-sm placeholder-charcoal-ink/50 focus:outline-none focus:ring-2 focus:ring-earth-yellow"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jmiller@apex.com"
                        className="w-full px-3.5 py-2.5 rounded-md bg-white text-earth-dark text-sm placeholder-charcoal-ink/50 focus:outline-none focus:ring-2 focus:ring-earth-yellow"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(317) 555-0143"
                        className="w-full px-3.5 py-2.5 rounded-md bg-white text-earth-dark text-sm placeholder-charcoal-ink/50 focus:outline-none focus:ring-2 focus:ring-earth-yellow"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-1">
                      Desired Sponsorship Level
                    </label>
                    <select
                      value={formData.sponsorshipTier}
                      onChange={(e) => setFormData({ ...formData, sponsorshipTier: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md bg-white text-earth-dark text-sm focus:outline-none focus:ring-2 focus:ring-earth-yellow"
                    >
                      <option value="Presenting Sponsor — $10,000 (Exclusive | One Available)">
                        Presenting Sponsor — $10,000 (Exclusive | One Available)
                      </option>
                      <option value="Gold Sponsor — $5,000 (Two Available • 10 Entries)">
                        Gold Sponsor — $5,000 (Two Available • 10 Entries)
                      </option>
                      <option value="Silver Sponsor — $2,500 (Four Available • 6 Entries)">
                        Silver Sponsor — $2,500 (Four Available • 6 Entries)
                      </option>
                      <option value="Bronze Sponsor — $1,000 (4 Entries)">
                        Bronze Sponsor — $1,000 (4 Entries)
                      </option>
                      <option value="Community Sponsor — $500 (2 Entries)">
                        Community Sponsor — $500 (2 Entries)
                      </option>
                      <option value="Community Recycling Challenge Sponsor — $2,500 (Exclusive)">
                        Community Recycling Challenge Sponsor — $2,500 (Exclusive)
                      </option>
                      <option value="Breakfast Sponsor — $750 (Exclusive)">
                        Breakfast Sponsor — $750 (Exclusive)
                      </option>
                      <option value="Awards Sponsor — $500 (Exclusive)">
                        Awards Sponsor — $500 (Exclusive)
                      </option>
                      <option value="Water Sponsor — $250 (Four Available)">
                        Water Sponsor — $250 (Four Available)
                      </option>
                      <option value="In-Kind / Custom Sponsorship Inquiry">
                        In-Kind / Custom Sponsorship Inquiry
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-1">
                      Notes / Custom Requests (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Specify company website, billing contact, or in-kind donation item details..."
                      className="w-full px-3.5 py-2 rounded-md bg-white text-earth-dark text-sm placeholder-charcoal-ink/50 focus:outline-none focus:ring-2 focus:ring-earth-yellow"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-md bg-earth-yellow hover:bg-[#FFE033] text-earth-dark font-bold text-sm uppercase tracking-wider transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm mt-2"
                  >
                    <span>Submit Sponsorship Pledge</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                /* Official RunSignup Runner Registration */
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-widest text-sky-renewal">
                      Official Registration Portal
                    </div>
                    <h3 className="text-2xl font-extrabold font-poppins text-white">
                      Register for the Race for Recycling 5K
                    </h3>
                    <p className="text-sm text-sand-beige/90 leading-relaxed">
                      Individual runner, walker, and virtual registrations are processed directly through our official RunSignup page.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-earth-yellow flex-shrink-0" />
                      <div>
                        <div className="font-bold text-white">April 17, 2027</div>
                        <div className="text-sand-beige/80">Race Day</div>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-earth-yellow flex-shrink-0" />
                      <div>
                        <div className="font-bold text-white">Fair Park, Dallas, TX</div>
                        <div className="text-sand-beige/80">In-Person &amp; Virtual</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/10 border border-white/15 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-earth-yellow">
                      <Trophy className="w-3.5 h-3.5" />
                      <span>Available Events on RunSignup</span>
                    </div>
                    <ul className="space-y-1.5 text-sm text-white/95">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-earth-yellow flex-shrink-0" />
                        <span>5K Road Race (Timed Run / Walk)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-earth-yellow flex-shrink-0" />
                        <span>1-Mile Family Fun Run &amp; Walk</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-earth-yellow flex-shrink-0" />
                        <span>Virtual Race Option</span>
                      </li>
                    </ul>
                  </div>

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
              )}

              <div className="text-center text-xs text-sand-beige/70 pt-2">
                Circles of Change is a registered 501(c)(3). Corporate sponsorships are tax-deductible to the fullest extent permitted by law.
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
