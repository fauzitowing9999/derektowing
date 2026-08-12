export const site = {
  name: "Fauzi Towing",
  tagline: "Solusi Derek & Logistik Alat Berat 24 Jam",
  phone: "087784644568",
  phoneIntl: "6287784644568",
  email: "fauzitowing99@gmail.com",
  address:
    "Jl. Raya STPI Curug, Serdang Wetan Rt 004 Rw02 , Kec. Legok, Kabupaten Tangerang, Banten 15820",
  hours: "Operasional 24 jam, 7 hari seminggu — termasuk hari libur nasional",
  whatsappMessage:
    "Halo Fauzi Towing, saya ingin berkonsultasi mengenai layanan derek dan pengangkutan.",
};

export const whatsappUrl = `https://api.whatsapp.com/send?phone=6287784644568&text=${encodeURIComponent(site.whatsappMessage)}`;

export const navItems = [
  { label: "Beranda", to: "/" },
  { label: "Tentang Kami", to: "/tentang-kami" },
  { label: "Layanan", to: "/layanan" },
  { label: "Kontak Kami", to: "/kontak-kami" },
] as const;
