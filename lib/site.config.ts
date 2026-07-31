export type Service = {
  name: string;
  description: string;
};

export type Feature = {
  title: string;
  description: string;
};

export const siteConfig = {
  name: "SiCetak",
  domain: "sicetak.my.id",
  tagline: "Cetak Mudah, Hasil Berkualitas",
  description:
    "Jasa percetakan foto, pas foto, polaroid, pembesaran, buku yasin, undangan, laminating, bingkai, dan jasa edit foto.",
  contact: {
    phoneDisplay: "0896-0950-5162",
    phoneTel: "+6289609505162",
    whatsapp: "https://wa.me/6289609505162",
    emailDisplay: "SICETAKID@GMAIL.COM",
    emailHref: "mailto:sicetakid@gmail.com",
    instagramDisplay: "@sicetakid",
    instagramHref: "https://www.instagram.com/sicetakid",
    instagramDm: "https://ig.me/m/sicetakid",
  },
  hours: {
    label: "Senin – Sabtu",
    value: "08.00 – 20.00 WIB",
    sunday: "Minggu: 09.00 – 17.00 WIB",
  },
  address: {
    label: "Alamat",
    value: "Buka di lokasi — hubungi kami untuk alamat lengkap",
  },
  services: [
    {
      name: "Cetak Foto / Pas Foto",
      description:
        "Cetak foto berkualitas untuk kebutuhan pribadi, surat, dan dokumen resmi.",
    },
    {
      name: "Cetak Polaroid",
      description: "Foto bergaya polaroid, cocok untuk hadiah dan kenangan.",
    },
    {
      name: "Cetak Pembesaran",
      description: "Cetak ukuran besar dengan hasil tajam dan warna akurat.",
    },
    {
      name: "Cetak Buku Yasin",
      description: "Buku yasin untuk acara keagamaan, tahlilan, dan pengajian.",
    },
    {
      name: "Undangan + Keplek",
      description: "Cetak undangan lengkap dengan keplek untuk berbagai acara.",
    },
    {
      name: "Laminating Foto",
      description: "Laminasi foto agar awet, anti air, dan terlindungi.",
    },
    {
      name: "Bingkai Foto",
      description: "Bingkai foto berbagai ukuran dengan pilihan desain.",
    },
    {
      name: "Jasa Edit Foto",
      description: "Edit foto untuk hasil terbaik sebelum dicetak.",
    },
  ],
  features: [
    {
      title: "Hasil Berkualitas",
      description: "Cetak tajam dengan warna akurat dan tahan lama.",
    },
    {
      title: "Harga Bersahabat",
      description: "Harga terjangkau tanpa mengorbankan kualitas hasil.",
    },
    {
      title: "Cepat & Tepat Waktu",
      description: "Proses cepat sesuai estimasi, hasil sesuai pesanan.",
    },
    {
      title: "Banyak Pilihan",
      description: "Layanan lengkap dari cetak foto hingga jasa edit.",
    },
    {
      title: "Bisa Custom",
      description: "Ukuran dan desain dapat disesuaikan kebutuhan Anda.",
    },
    {
      title: "Melayani dengan Ramah",
      description: "Konsultasi gratis untuk kebutuhan cetak Anda.",
    },
  ],
} as const;
