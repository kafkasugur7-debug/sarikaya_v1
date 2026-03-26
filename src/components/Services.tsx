"use client";
import { motion } from "framer-motion";
import {
  Car,
  Shield,
  Home,
  Building2,
  Store,
  Cog,
  HeartPulse,
  Stethoscope,
  Wheat,
  Armchair,
  Globe,
  Truck,
  UserCheck,
  ShieldCheck,
  Flame,
  Heart,
  Plane,
  PiggyBank,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";

interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

const services: Service[] = [
  {
    title: "Trafik Sigortası",
    icon: Car,
    description:
      "Zorunlu Mali Mesuliyet Sigortası. Aracınızın üçüncü şahıslara vereceği zararları karşılar.",
  },
  {
    title: "Kasko Sigortası",
    icon: Shield,
    description:
      "Aracınızı hırsızlık, kaza, doğal afet ve diğer risklere karşı kapsamlı koruma altına alır.",
  },
  {
    title: "Konut Sigortası",
    icon: Home,
    description:
      "Evinizi yangın, hırsızlık, su basması ve doğal afetlere karşı güvence altına alır.",
  },
  {
    title: "DASK (Deprem Sigortası)",
    icon: Building2,
    description:
      "Zorunlu Deprem Sigortası. Deprem sonucu oluşacak hasarları teminat altına alır.",
  },
  {
    title: "İş Yeri Sigortası",
    icon: Store,
    description:
      "İş yerinizi yangın, hırsızlık, doğal afet ve iş kazalarına karşı korur.",
  },
  {
    title: "İ.M.M. Sigortası",
    icon: Cog,
    description:
      "İhtiyari Mali Mesuliyet Sigortası. Trafik sigortası limitini aşan hasarları karşılar.",
  },
  {
    title: "Özel Sağlık Sigortası",
    icon: HeartPulse,
    description:
      "Özel hastanelerde tedavi imkanı sunan kapsamlı sağlık güvencesi.",
  },
  {
    title: "TSS (Tamamlayıcı Sağlık)",
    icon: Stethoscope,
    description:
      "SGK'nın karşılamadığı fark ücretlerini tamamlayan uygun fiyatlı sağlık sigortası.",
  },
  {
    title: "TARSİM (Tarım Sigortası)",
    icon: Wheat,
    description:
      "Tarımsal ürünlerinizi don, dolu, sel ve kuraklığa karşı devlet destekli sigorta.",
  },
  {
    title: "Koltuk Sigortası",
    icon: Armchair,
    description:
      "Araçtaki yolcuların kaza sonucu yaralanma veya vefatını teminat altına alır.",
  },
  {
    title: "Yeşil Kart",
    icon: Globe,
    description:
      "Yurt dışı seyahatlerinde aracınız için geçerli uluslararası sigorta belgesi.",
  },
  {
    title: "Nakliyat Sigortası",
    icon: Truck,
    description:
      "Taşınan malların nakliye sırasında oluşabilecek hasarlarını güvence altına alır.",
  },
  {
    title: "Ferdi Kaza Sigortası",
    icon: UserCheck,
    description:
      "Ani ve beklenmedik kazalarda size ve ailenize mali güvence sağlar.",
  },
  {
    title: "All Risk Sigortası",
    icon: ShieldCheck,
    description:
      "Tüm riskleri kapsayan en geniş kapsamlı sigorta paketi.",
  },
  {
    title: "Yangın Sigortası",
    icon: Flame,
    description:
      "Yangın, yıldırım, infilak sonucu oluşan maddi hasarları karşılar.",
  },
  {
    title: "Hayat Sigortası",
    icon: Heart,
    description:
      "Sizi ve sevdiklerinizi beklenmedik durumlara karşı mali olarak korur.",
  },
  {
    title: "Seyahat Sigortası",
    icon: Plane,
    description:
      "Yurt içi ve yurt dışı seyahatlerinizde sağlık ve bagaj güvencesi.",
  },
  {
    title: "Emeklilik (BES)",
    icon: PiggyBank,
    description:
      "Bireysel Emeklilik Sistemi ile geleceğiniz için birikim yapın, devlet katkısı kazanın.",
  },
  {
    title: "Yol Yardım",
    icon: LifeBuoy,
    description:
      "7/24 yol yardım hizmeti. Çekici, lastik değişimi, yakıt ikmali.",
  },
];

function ServiceCard({ title, description, icon: IconComponent }: Service) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-200 hover:border-primary/30 group cursor-pointer">
      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
        <IconComponent
          size={28}
          className="text-primary group-hover:text-white transition-colors"
        />
      </div>
      <h3 className="font-heading font-semibold text-lg text-neutral-900 mb-2">
        {title}
      </h3>
      <p className="text-neutral-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

export function Services() {
  return (
    <section id="hizmetler" className="section-padding bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-neutral-900 text-center mb-4">
            Sigorta Hizmetlerimiz
          </h2>
          <p className="font-body text-neutral-600 text-center text-lg max-w-2xl mx-auto mb-12">
            19 farklı sigorta kategorisinde en uygun fiyatlarla yanınızdayız
          </p>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5 },
                },
              }}
            >
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
