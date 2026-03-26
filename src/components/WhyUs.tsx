"use client";
import {
  Award,
  Building,
  BadgePercent,
  ListChecks,
  FileSearch,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { AnimatedSection } from "./AnimatedSection";

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  stat?: string;
}

const features: Feature[] = [
  {
    title: "25 Yıllık Tecrübe",
    icon: Award,
    stat: "25",
    description:
      "2001'den bu yana sigorta sektöründe güvenilir hizmet veriyoruz. Tecrübemizle en doğru poliçeyi sizin için seçiyoruz.",
  },
  {
    title: "34 Sigorta Şirketi",
    icon: Building,
    stat: "34",
    description:
      "Türkiye'nin en büyük 34 sigorta şirketiyle anlaşmalıyız. Tek seferde onlarca teklif karşılaştırma imkanı.",
  },
  {
    title: "En Uygun Fiyat",
    icon: BadgePercent,
    description:
      "Tüm şirketlerden anlık teklif alarak size en uygun fiyatlı poliçeyi sunuyoruz.",
  },
  {
    title: "Her Üründe Onlarca Teklif",
    icon: ListChecks,
    description:
      "Her sigorta ürünü için birden fazla şirketten teklif hazırlıyoruz. Siz en uygununu seçin.",
  },
  {
    title: "Hasar Dosyası Takibi",
    icon: FileSearch,
    description:
      "Hasar anında yanınızdayız. Dosyanızı baştan sona takip ediyor, sürecinizi kolaylaştırıyoruz.",
  },
  {
    title: "Zamanında Yenileme",
    icon: Clock,
    description:
      "Poliçe bitiş tarihinizi takip ediyoruz. Süresi dolmadan sizi bilgilendiriyor, yenileme teklifinizi hazırlıyoruz.",
  },
];

function Counter({ target }: { target: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const unsubscribe = rounded.on("change", (v) => {
      node.textContent = String(v);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(count, target, { duration: 2, ease: "easeOut" });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(node);

    return () => {
      unsubscribe();
      observer.disconnect();
    };
  }, [count, rounded, target]);

  return <span ref={ref}>0</span>;
}

function FeatureCard({ title, description, icon: IconComponent, stat }: Feature) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border-l-4 border-primary group">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
          <IconComponent
            size={28}
            className="text-primary group-hover:text-white transition-colors"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {stat && (
              <span className="text-3xl font-heading font-extrabold text-primary">
                <Counter target={parseInt(stat)} />+
              </span>
            )}
            <h3 className="font-heading font-semibold text-lg text-neutral-900">
              {title}
            </h3>
          </div>
          <p className="text-neutral-600 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}

export function WhyUs() {
  return (
    <section id="neden-biz" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-neutral-900 text-center mb-4">
            Neden Sarıkaya Sigorta?
          </h2>
          <p className="font-body text-neutral-600 text-center text-lg max-w-2xl mx-auto mb-12">
            25 yıllık tecrübemizle size en iyi hizmeti sunuyoruz
          </p>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5 },
                },
              }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
