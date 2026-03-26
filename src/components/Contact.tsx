"use client";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { AnimatedSection } from "./AnimatedSection";

interface FormData {
  name: string;
  phone: string;
  serviceType: string;
  message: string;
}

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (data: FormData) => {
    console.log("Form gönderildi:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="iletisim" className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Sol: İletişim Bilgileri */}
          <AnimatedSection>
            <div className="space-y-6">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">
                İletişim
              </h2>
              <p className="text-white/70">
                Tüm sigorta işlemleriniz için bize ulaşın. Size en kısa sürede
                dönüş yapalım.
              </p>

              <div className="space-y-4">
                {/* Adres */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Adres</p>
                    <p className="text-white/70">
                      Alipaşa Mh. Org. Asım GÜNDÜZ Cd. No:12
                      <br />
                      1. Noter Yanı, KÜTAHYA
                    </p>
                  </div>
                </div>

                {/* Telefon */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Telefon</p>
                    <a
                      href="tel:+905065063001"
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      0 506 506 30 01
                    </a>
                  </div>
                </div>

                {/* E-posta */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">E-posta</p>
                    <a
                      href="mailto:fatihsarikaya@yandex.com"
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      fatihsarikaya@yandex.com
                    </a>
                  </div>
                </div>

                {/* Çalışma Saatleri */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Çalışma Saatleri</p>
                    <p className="text-white/70">
                      Pazartesi - Cumartesi: 09:00 - 18:00
                    </p>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="rounded-xl overflow-hidden h-48 mt-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3052.5!2d29.9776!3d39.4176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDI1JzAzLjQiTiAyOcKwNTgnMzkuNCJF!5e0!3m2!1str!2str!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sarıkaya Sigorta Konum"
                />
              </div>

              {/* Dükkan Ön Cephe Fotoğrafı */}
              <div className="rounded-xl overflow-hidden relative h-48 mt-6 shadow-md border border-white/10 hidden md:block">
                <Image
                  src="/images/shop-logos.jpg"
                  alt="Sarıkaya Sigorta Dükkan Önü"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Sağ: Form */}
          <AnimatedSection delay={0.2}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white rounded-2xl p-8 shadow-2xl"
            >
              <h3 className="font-heading font-bold text-2xl text-neutral-900 mb-6">
                Ücretsiz Teklif Alın
              </h3>

              {submitted && (
                <div className="bg-accent-green/10 border border-accent-green/30 text-accent-green rounded-xl px-4 py-3 mb-6 font-body text-sm">
                  ✓ Mesajınız başarıyla gönderildi! En kısa sürede size dönüş
                  yapacağız.
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Ad Soyad
                  </label>
                  <input
                    type="text"
                    placeholder="Adınız ve soyadınız"
                    {...register("name", { required: "Ad Soyad zorunludur" })}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-neutral-900"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    placeholder="05XX XXX XX XX"
                    {...register("phone", { required: "Telefon zorunludur" })}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-neutral-900"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Sigorta Türü
                  </label>
                  <select
                    {...register("serviceType")}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-neutral-700"
                  >
                    <option value="">Seçiniz...</option>
                    <option>Trafik Sigortası</option>
                    <option>Kasko Sigortası</option>
                    <option>Konut Sigortası</option>
                    <option>DASK</option>
                    <option>İş Yeri Sigortası</option>
                    <option>Sağlık Sigortası</option>
                    <option>Hayat Sigortası</option>
                    <option>Diğer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Mesajınız
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Teklif almak istediğiniz sigorta hakkında kısa bilgi..."
                    {...register("message")}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none text-neutral-900"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-4 rounded-xl font-body font-semibold text-lg hover:bg-primary-dark transition-colors cursor-pointer"
                >
                  Teklif İste
                </button>
              </div>

              <p className="text-xs text-neutral-400 mt-4 text-center">
                Bilgileriniz gizli tutulacaktır. En kısa sürede size dönüş
                yapılacaktır.
              </p>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
