"use client";
import Image from "next/image";
import { User } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";

export function About() {
  return (
    <section id="hakkimizda" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Sol: Acente Fotoğrafı */}
          <AnimatedSection>
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-full aspect-[4/5] rounded-2xl bg-neutral-100 flex flex-col items-center justify-center overflow-hidden shadow-sm">
                <Image
                  src="/images/shop-front.jpg"
                  alt="Sarıkaya Sigorta Acentesi"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                {/* Opaklık katmanı ve metin */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 flex flex-col items-center">
                  <p className="font-heading font-bold text-white text-lg">
                    Fatih SARIKAYA
                  </p>
                  <p className="text-sm text-neutral-200 font-body">
                    Acente Yetkilisi
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Sağ: Metin */}
          <AnimatedSection delay={0.2}>
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
                <span className="text-primary font-body font-semibold text-sm">
                  Hakkımızda
                </span>
              </div>

              <h2 className="font-heading font-bold text-3xl md:text-4xl text-neutral-900 mb-2">
                Fatih Sarıkaya
              </h2>
              <p className="font-heading font-medium text-primary text-lg mb-8">
                Sarıkaya Sigorta Yetkilisi
              </p>

              <div className="space-y-5">
                <p className="text-neutral-700 leading-relaxed">
                  25 yılı aşkın süredir sigorta sektöründe hizmet veren Sarıkaya
                  Sigorta, TiMURLAR Sigorta - Win Grup Sigorta ve Reasürans
                  Brokerliği A.Ş.&apos;nin Kütahya Sarıkaya Şubesi olarak faaliyet
                  göstermektedir.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  34 sigorta şirketiyle anlaşmalı olarak çalışan firmamız,
                  müşterilerine en uygun fiyat garantisi ile trafik, kasko, konut,
                  DASK, sağlık, hayat ve daha birçok sigorta branşında hizmet
                  sunmaktadır.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Müşteri memnuniyetini ön planda tutan ekibimiz, poliçe
                  düzenlemeden hasar takibine kadar tüm süreçlerde yanınızdadır.
                </p>
              </div>

              {/* İstatistikler */}
              <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-neutral-200">
                <div className="text-center">
                  <p className="font-heading font-extrabold text-3xl text-primary">
                    25+
                  </p>
                  <p className="text-sm text-neutral-600 mt-1">Yıllık Tecrübe</p>
                </div>
                <div className="text-center">
                  <p className="font-heading font-extrabold text-3xl text-primary">
                    34
                  </p>
                  <p className="text-sm text-neutral-600 mt-1">Sigorta Şirketi</p>
                </div>
                <div className="text-center">
                  <p className="font-heading font-extrabold text-3xl text-primary">
                    19
                  </p>
                  <p className="text-sm text-neutral-600 mt-1">Hizmet Kategorisi</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
