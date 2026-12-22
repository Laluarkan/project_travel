import type { Locale } from "@/types/travel";

export interface Dictionary {
  nav: {
    home: string;
    destinations: string;
    tours: string;
    toursBadge: string;
    map: string;
    fleet: string;
    experiences: string;
    contact: string;
    waCta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    titlePrefix: string;
    titleItalic: string;
    titleSecondLine: string;
    subtitle: string;
    cta: string;
  };
  toursSection: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    headingEnd: string;
    exploreBtn: string;
    centerLink: string;
    prevAria: string;
    nextAria: string;
    modalHighlights: string;
    modalIncludes: string;
    modalBookWa: string;
    modalCustomTrip: string;
    modalStartingFrom: string;
  };
  aboutSection: {
    eyebrow: string;
    statement: string;
    leftToggleLabel: string;
    leftCopyStart: string;
    leftCopyBold: string;
    leftButton: string;
    centerPill: string;
    rightBigNumber: string;
    rightTitle: string;
    rightSubtitle: string;
  };
  fleetSection: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    subtitle: string;
    seatsUnit: string;
    luggageUnit: string;
    fulldayLabel: string;
    airportLabel: string;
    popularBadge: string;
    bookBtn: string;
    filterAll: string;
    filterPrivate: string;
    filterGroup: string;
  };
  metricsSection: {
    heading: string;
    subtitle: string;
  };
  footer: {
    headingStart: string;
    headingItalic: string;
    ctaButton: string;
    subNote: string;
    creditLine: string;
    copyright: string;
  };
  tripBuilder: {
    badge: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    dateLabel: string;
    guestsLabel: string;
    durationLabel: string;
    durationUnit: string;
    destinationsLabel: string;
    fleetLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitWa: string;
    close: string;
  };
}

export const DICTIONARY: Record<Locale, Dictionary> = {
  id: {
    nav: {
      home: "Beranda",
      destinations: "Destinasi",
      tours: "Paket",
      toursBadge: "POPULER",
      map: "Peta",
      fleet: "Armada",
      experiences: "Rute Bebas",
      contact: "Kontak",
      waCta: "WhatsApp",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
    },
    hero: {
      titlePrefix: "Wisata Lombok",
      titleItalic: "Lebih Mudah.",
      titleSecondLine: "Paket tour & sewa mobil dari Mataram.",
      subtitle:
        "Jemput langsung di Bandara Lombok, paket wisata harian, dan sewa mobil plus sopir lokal.",
      cta: "Buat Rencana Trip",
    },
    toursSection: {
      eyebrow: "PAKET WISATA",
      headingStart: "Paket Wisata",
      headingItalic: "Paling Laris",
      headingEnd: "di Lombok",
      exploreBtn: "Lihat Detail",
      centerLink: "Buat Paket Sendiri",
      prevAria: "Paket sebelumnya",
      nextAria: "Paket berikutnya",
      modalHighlights: "Tujuan Utama",
      modalIncludes: "Sudah Termasuk",
      modalBookWa: "Pesan via WhatsApp",
      modalCustomTrip: "Ubah Rute Ini",
      modalStartingFrom: "Mulai dari",
    },
    aboutSection: {
      eyebrow: "BEBAS ATUR RUTE",
      statement:
        "Pilih sendiri tempat wisata, jam jemput, dan jenis mobil sesuai kebutuhan perjalanan Anda.",
      leftToggleLabel: "all-inclusive",
      leftCopyStart: "Atur jadwal sendiri tanpa digabung rombongan lain — ",
      leftCopyBold: "mobil bersih, sopir ramah, harga jelas.",
      leftButton: "Pilih Destinasi",
      centerPill: "Sopir Lokal",
      rightBigNumber: "40+",
      rightTitle: "Rute Wisata Lombok",
      rightSubtitle: "Melayani wisata pantai, 3 Gili, pegunungan, hingga desa adat.",
    },
    fleetSection: {
      eyebrow: "SEWA ARMADA",
      headingStart: "Pilih Mobil",
      headingItalic: "Sesuai Rombongan",
      subtitle:
        "Jemput di Bandara Lombok (BIZAM), Mataram, Senggigi, atau Mandalika. Semua harga sudah termasuk sopir & BBM.",
      seatsUnit: "Kursi",
      luggageUnit: "Koper",
      fulldayLabel: "Fullday 12 Jam",
      airportLabel: "Jemput Bandara",
      popularBadge: "Favorit",
      bookBtn: "Pesan Mobil",
      filterAll: "Semua",
      filterPrivate: "Keluarga",
      filterGroup: "Rombongan",
    },
    metricsSection: {
      heading: "Lombok Trails dalam angka",
      subtitle:
        "Dipercaya wisatawan lokal dan mancanegara untuk paket wisata, antar jemput bandara, dan sewa mobil di Lombok.",
    },
    footer: {
      headingStart: "Siap liburan ke Lombok?",
      headingItalic: "Chat kami sekarang.",
      ctaButton: "Chat WhatsApp",
      subNote: "Balas cepat · Gratis tanya harga & jadwal",
      creditLine: "Lombok Trails — Travel & Sewa Mobil Mataram",
      copyright: "Hak cipta dilindungi.",
    },
    tripBuilder: {
      badge: "ATUR TRIP SENDIRI",
      title: "Buat Rencana Wisata Anda",
      subtitle: "Isi detail singkat di bawah, tim kami langsung kirim estimasi harga ke WhatsApp Anda.",
      nameLabel: "Nama Anda",
      namePlaceholder: "Contoh: Budi Santoso",
      dateLabel: "Tanggal Berangkat",
      guestsLabel: "Jumlah Orang",
      durationLabel: "Lama Trip",
      durationUnit: "Hari",
      destinationsLabel: "Pilih Tempat Wisata",
      fleetLabel: "Pilih Mobil",
      notesLabel: "Catatan (Opsional)",
      notesPlaceholder: "Contoh: Jemput di Bandara Lombok jam 10 pagi.",
      submitWa: "Kirim ke WhatsApp",
      close: "Tutup",
    },
  },
  en: {
    nav: {
      home: "Home",
      destinations: "Destinations",
      tours: "Tours",
      toursBadge: "POPULAR",
      map: "Map",
      fleet: "Cars",
      experiences: "Custom Trip",
      contact: "Contact",
      waCta: "WhatsApp",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      titlePrefix: "Lombok Travel",
      titleItalic: "Made Easy.",
      titleSecondLine: "Private tours & car rental from Mataram.",
      subtitle:
        "Lombok Airport pickup, private day tours, and clean cars with experienced local drivers.",
      cta: "Plan My Trip",
    },
    toursSection: {
      eyebrow: "TOUR PACKAGES",
      headingStart: "Most Popular",
      headingItalic: "Lombok",
      headingEnd: "Tours",
      exploreBtn: "View Details",
      centerLink: "Create Custom Tour",
      prevAria: "Previous tour",
      nextAria: "Next tour",
      modalHighlights: "Main Stops",
      modalIncludes: "Included",
      modalBookWa: "Book via WhatsApp",
      modalCustomTrip: "Customize Route",
      modalStartingFrom: "From",
    },
    aboutSection: {
      eyebrow: "CUSTOM ROUTES",
      statement:
        "Pick your own Lombok stops, pickup time, and car type to match your group and schedule.",
      leftToggleLabel: "all-inclusive",
      leftCopyStart: "Private trip without strangers — ",
      leftCopyBold: "clean cars, local drivers, clear rates.",
      leftButton: "Pick Destinations",
      centerPill: "Local Drivers",
      rightBigNumber: "40+",
      rightTitle: "Lombok Routes",
      rightSubtitle: "Beaches, Gili Islands, waterfalls, and traditional villages.",
    },
    fleetSection: {
      eyebrow: "CAR RENTAL",
      headingStart: "Choose a Car",
      headingItalic: "for Your Group",
      subtitle:
        "Direct pickup at Lombok Airport (BIZAM), Mataram, Senggigi, or Mandalika. Driver and fuel included.",
      seatsUnit: "Seats",
      luggageUnit: "Bags",
      fulldayLabel: "Full-day 12h",
      airportLabel: "Airport Pickup",
      popularBadge: "Popular",
      bookBtn: "Book Car",
      filterAll: "All",
      filterPrivate: "Family",
      filterGroup: "Groups",
    },
    metricsSection: {
      heading: "Lombok Trails in numbers",
      subtitle:
        "Trusted by local and international travelers for private tours, airport pickups, and car rentals in Lombok.",
    },
    footer: {
      headingStart: "Ready for Lombok?",
      headingItalic: "Chat with us now.",
      ctaButton: "Chat on WhatsApp",
      subNote: "Fast reply · Free price & schedule quote",
      creditLine: "Lombok Trails — Private Tours & Car Rental in Mataram",
      copyright: "All rights reserved.",
    },
    tripBuilder: {
      badge: "CUSTOM TRIP",
      title: "Plan Your Lombok Trip",
      subtitle: "Fill in the quick details below and get an instant quote on WhatsApp.",
      nameLabel: "Your Name",
      namePlaceholder: "e.g. Sarah Jenkins",
      dateLabel: "Travel Date",
      guestsLabel: "Guests",
      durationLabel: "Duration",
      durationUnit: "Days",
      destinationsLabel: "Select Places",
      fleetLabel: "Select Car",
      notesLabel: "Notes (Optional)",
      notesPlaceholder: "e.g. Lombok Airport pickup at 10 AM.",
      submitWa: "Send to WhatsApp",
      close: "Close",
    },
  },
};
