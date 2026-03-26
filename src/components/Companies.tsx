"use client";
import { AnimatedSection } from "./AnimatedSection";

const insuranceCompanies = [
  "Anadolu Sigorta",
  "Quick Sigorta",
  "Ray Sigorta",
  "Allianz Sigorta",
  "Sompo Sigorta",
  "Doğa Sigorta",
  "Türkiye Sigorta",
  "Generali Sigorta",
  "Neova Sigorta",
  "HDI Sigorta",
  "Koru Sigorta",
  "Magdeburger Sigorta",
  "Zurich Sigorta",
  "Corpus Sigorta",
  "Şeker Sigorta",
  "Orient Sigorta",
  "Ana Sigorta",
  "Hepiyi Sigorta",
  "AXA Sigorta",
  "Prive Sigorta",
  "Gulf Sigorta",
  "Aveon Sigorta",
  "AK Sigorta",
  "Atlas Mutuel Sigorta",
  "Mapfre Sigorta",
  "Türk Nippon Sigorta",
  "Ankara Sigorta",
  "Demir Sigorta",
];

const lifeCompanies = [
  "Viennalife",
  "Allianz Hayat ve Emeklilik",
  "AXA Hayat Emeklilik",
  "Türkiye Hayat Emeklilik",
  "Acıbadem Sigorta (Bupa)",
  "HDI Fiba Emeklilik",
];

const allCompanies = [...insuranceCompanies, ...lifeCompanies];

export function Companies() {
  return (
    <section id="sirketler" className="section-padding bg-neutral-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-neutral-900 text-center mb-4">
            Anlaşmalı Sigorta Şirketlerimiz
          </h2>
          <p className="font-body text-neutral-600 text-center text-lg max-w-2xl mx-auto mb-12">
            34 sigorta şirketinin gücü, tek adreste
          </p>
        </AnimatedSection>

        {/* Marquee */}
        <div className="relative">
          {/* Gradient Fade Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-neutral-50 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-neutral-50 to-transparent z-10" />

          <div className="overflow-hidden mb-8">
            <div className="animate-marquee flex gap-6 w-max">
              {[...allCompanies, ...allCompanies].map((company, i) => (
                <div
                  key={`${company}-${i}`}
                  className="flex-shrink-0 bg-white rounded-xl px-6 py-4 shadow-sm border border-neutral-200 hover:border-primary/30 hover:shadow-md transition-all duration-300"
                >
                  <span className="font-heading font-medium text-sm text-neutral-800 whitespace-nowrap">
                    {company}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Grid Fallback / Additional Display */}
        <AnimatedSection delay={0.2}>
          <div className="mt-8">
            <h3 className="font-heading font-semibold text-lg text-neutral-800 text-center mb-6">
              Tüm Anlaşmalı Şirketlerimiz
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {allCompanies.map((company) => (
                <div
                  key={company}
                  className="bg-white rounded-xl px-4 py-3 text-center shadow-sm border border-neutral-200 hover:border-primary/30 hover:shadow-md transition-all duration-300"
                >
                  <span className="font-body text-xs sm:text-sm text-neutral-700">
                    {company}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
