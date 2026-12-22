import Image from "next/image";
import { Briefcase, Check, Mail, MapPin, MessageCircle, Users } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import {
  buildFleetBookingUrl,
  buildGeneralInquiryUrl,
  buildTourBookingUrl,
  formatPriceFull,
} from "@/lib/whatsapp";
import type { FleetVehicle, TourPackage } from "@/types/travel";

interface StarterLandingPageProps {
  tours: TourPackage[];
  vehicles: FleetVehicle[];
}

/**
 * Starter / Entry Tier Landing Page (1 Bahasa Indonesia, statis, tanpa animasi kompleks,
 * tanpa filter interaktif, tanpa modal detail/trip planner, langsung arahkan ke WhatsApp).
 * Cocok sebagai pembanding paket dasar vs paket Standard & Interaktif.
 */
export function StarterLandingPage({ tours, vehicles }: StarterLandingPageProps) {
  const waHref = buildGeneralInquiryUrl("id");

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Simple Static Top Header (1 Bahasa Indonesia, tanpa floating pill / language switch) */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#home" className="flex items-center gap-2 font-semibold text-navy">
            <svg width="18" height="16" viewBox="0 0 24 20" fill="none" aria-hidden="true">
              <path d="M10.5 2L1 18H20L10.5 2Z" fill="currentColor" />
              <path d="M16.5 7.5L11.5 18H23L16.5 7.5Z" fill="currentColor" fillOpacity="0.55" />
            </svg>
            <span className="text-base tracking-tight">{SITE_CONFIG.brandName}</span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="hover:text-navy">Beranda</a>
            <a href="#tours" className="hover:text-navy">Paket Wisata</a>
            <a href="#fleet" className="hover:text-navy">Sewa Mobil</a>
            <a href="#contact" className="hover:text-navy">Kontak</a>
          </nav>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      <main>
        {/* Simple Clean Hero (Tanpa 3D Tunnel, tanpa Trip Builder Modal) */}
        <section id="home" className="relative flex min-h-[78svh] items-center bg-navy text-white">
          <Image
            src="/images/hero-rinjani.jpg"
            alt="Gunung Rinjani Lombok"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/45 to-slate-950/75"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-slate-200 uppercase">
                Travel &amp; Sewa Mobil Mataram, Lombok
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl leading-tight">
                Wisata Lombok Lebih Mudah. Paket Tour &amp; Sewa Mobil dari Mataram.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                Melayani antar jemput Bandara Lombok (BIZAM), paket wisata harian, dan sewa mobil
                bersih dengan sopir lokal berpengalaman.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-slate-100"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>Pesan via WhatsApp</span>
                </a>
                <a
                  href="#tours"
                  className="inline-flex items-center justify-center rounded-lg border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  Lihat Paket Wisata
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Simple Static Grid: Paket Wisata (Tanpa 3D Carousel & Tanpa Modal Detail) */}
        <section id="tours" className="scroll-mt-20 bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                Paket Wisata Lombok
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Pilihan rute wisata populer dari Mataram, Senggigi, dan Bandara Lombok.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {tours.map((tour) => (
                <article
                  key={tour.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div className="relative aspect-[16/10] w-full bg-slate-100">
                    <Image
                      src={tour.image}
                      alt={tour.title.id}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span>{tour.region.id}</span>
                        <span>{tour.duration.id}</span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-semibold text-navy">{tour.title.id}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {tour.shortDescription.id}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <div>
                        <span className="block text-[11px] text-slate-500">Mulai dari</span>
                        <span className="text-base font-bold tabular-nums text-navy">
                          {formatPriceFull(tour.price, "id")}
                        </span>
                      </div>
                      <a
                        href={buildTourBookingUrl(tour, "id")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Pesan</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Simple Static Grid: Sewa Armada (Tanpa Filter Tab) */}
        <section id="fleet" className="scroll-mt-20 border-t border-slate-100 bg-surface py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                Sewa Mobil &amp; Armada
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Harga sudah termasuk sopir lokal &amp; BBM untuk area Mataram, Bandara BIZAM, dan wisata Lombok.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {vehicles.map((vehicle) => (
                <article
                  key={vehicle.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white sm:flex-row"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 bg-slate-100 sm:aspect-auto sm:w-48">
                    <Image
                      src={vehicle.image}
                      alt={vehicle.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 200px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="text-base font-semibold text-navy">{vehicle.name}</h3>
                      <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" /> {vehicle.seats} Kursi
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5" /> {vehicle.luggage} Koper
                        </span>
                      </div>
                      <ul className="mt-2.5 space-y-1">
                        {vehicle.features.id.slice(0, 2).map((feat) => (
                          <li key={feat} className="flex items-center gap-1.5 text-xs text-slate-600">
                            <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                      <div>
                        <span className="block text-[10px] text-slate-500 uppercase">Fullday 12 Jam</span>
                        <span className="text-sm font-bold tabular-nums text-navy">
                          {formatPriceFull(vehicle.priceFullday, "id")}
                        </span>
                      </div>
                      <a
                        href={buildFleetBookingUrl(vehicle, "id")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                      >
                        <span>Pesan Mobil</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Simple Footer */}
      <footer id="contact" className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-white">{SITE_CONFIG.brandName}</h2>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{SITE_CONFIG.address.id}</span>
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {SITE_CONFIG.email} · {SITE_CONFIG.phoneDisplay}
                </span>
              </p>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-slate-100"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              <span>Chat WhatsApp</span>
            </a>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5 text-xs text-slate-500">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Hak cipta dilindungi.
          </div>
        </div>
      </footer>
    </div>
  );
}
