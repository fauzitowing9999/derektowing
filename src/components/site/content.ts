import {
  Award,
  Clock,
  Construction,
  Forklift,
  HeartHandshake,
  ShieldCheck,
  Truck,
  Users,
  Wallet,
} from "lucide-react";

export const services = [
  {
    icon: Truck,
    title: "Derek Mobil, Truk & Bus",
    description:
      "Penanganan cepat dan aman untuk kendaraan penumpang maupun komersial — baik dalam kondisi darurat, pasca kecelakaan, mogok, maupun relokasi antarkota.",
    points: [
      "Armada flatbed dan self-loader",
      "Penjemputan darurat 24 jam",
      "Pengiriman antarpulau terjadwal",
    ],
  },
  {
    icon: Construction,
    title: "Pengangkutan Alat Konstruksi",
    description:
      "Mobilisasi ekskavator, buldoser, hingga crane menuju lokasi proyek atau bengkel perbaikan menggunakan armada khusus dengan prosedur pengikatan standar.",
    points: [
      "Trailer dan lowbed kapasitas besar",
      "Perencanaan rute dan perizinan",
      "Pengawasan muat–bongkar oleh supervisor",
    ],
  },
  {
    icon: Forklift,
    title: "Mobilisasi Alat Berat",
    description:
      "Pemindahan forklift, genset, dan mesin industri berukuran besar secara presisi dan efisien, dengan perhitungan beban serta titik angkat yang tepat.",
    points: [
      "Analisis beban sebelum pengangkutan",
      "Peralatan rigging bersertifikat",
      "Dokumentasi kondisi unit",
    ],
  },
] as const;

export const advantages = [
  {
    icon: Users,
    title: "Tim Profesional",
    description:
      "Operator dan driver berpengalaman yang terlatih menangani beragam tipe kendaraan serta unit alat berat.",
  },
  {
    icon: Clock,
    title: "Respons Cepat",
    description:
      "Pusat koordinasi aktif sepanjang hari dengan armada siaga di titik-titik strategis Jabodetabek.",
  },
  {
    icon: Award,
    title: "Berpengalaman",
    description:
      "Rekam jejak panjang melayani pelanggan pribadi, perusahaan logistik, hingga kontraktor proyek.",
  },
  {
    icon: Wallet,
    title: "Harga Kompetitif",
    description:
      "Penawaran transparan tanpa biaya tersembunyi, disusun sesuai jarak, tipe unit, dan tingkat kesulitan.",
  },
  {
    icon: ShieldCheck,
    title: "Layanan 24/7",
    description:
      "Kesiapan penuh setiap hari, termasuk akhir pekan dan hari libur nasional, untuk situasi mendesak.",
  },
  {
    icon: HeartHandshake,
    title: "Kepuasan Pelanggan",
    description:
      "Komunikasi terbuka di setiap tahap pengangkutan, dari penjemputan hingga serah terima unit.",
  },
] as const;

export const values = [
  {
    icon: ShieldCheck,
    title: "Keselamatan Utama",
    description:
      "Setiap penugasan dimulai dari penilaian risiko dan diakhiri dengan pemeriksaan kondisi unit.",
  },
  {
    icon: Clock,
    title: "Keandalan Waktu",
    description:
      "Kami memperlakukan estimasi waktu sebagai komitmen, bukan sekadar perkiraan.",
  },
  {
    icon: HeartHandshake,
    title: "Integritas",
    description:
      "Penawaran jujur, laporan apa adanya, dan tanggung jawab penuh atas unit yang kami bawa.",
  },
  {
    icon: Award,
    title: "Peningkatan Berkelanjutan",
    description:
      "Peremajaan armada dan pelatihan tim dilakukan secara berkala mengikuti standar industri.",
  },
] as const;

export const stats = [
  { value: "10+", label: "Tahun Pengalaman" },
  { value: "5.000+", label: "Unit Terangkut" },
  { value: "24/7", label: "Layanan Siaga" },
  { value: "6", label: "Wilayah Operasional" },
] as const;
