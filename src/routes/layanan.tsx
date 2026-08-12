import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeader } from "@/components/site/section-header";
import { Stagger } from "@/components/site/reveal";
import { FeatureCard, ServiceCard } from "@/components/site/cards";
import { CTASection } from "@/components/site/cta-section";
import { advantages, services } from "@/components/site/content";

const title = "Layanan — Fauzi Towing";
const description =
  "Layanan derek mobil, truk, dan bus, pengangkutan alat konstruksi, serta mobilisasi alat berat dengan armada khusus dan operator berpengalaman.";

export const Route = createFileRoute("/layanan")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/layanan" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/layanan" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: s.title,
              description: s.description,
              provider: { "@type": "LocalBusiness", name: "Fauzi Towing" },
            },
          })),
        }),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Layanan"
        title="Layanan derek dan pengangkutan yang lengkap"
        description="Setiap layanan disusun mengikuti karakter unit yang diangkut, mulai dari kendaraan penumpang hingga mesin proyek berkapasitas besar."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard
                key={s.title}
                icon={s.icon}
                index={i + 1}
                title={s.title}
                description={s.description}
                points={[...s.points]}
                withCta
              />
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="Cara Kerja"
            title="Empat langkah sederhana menuju penanganan"
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "1. Hubungi Kami",
                description:
                  "Sampaikan lokasi, tipe unit, dan kondisi kendaraan melalui telepon atau WhatsApp.",
              },
              {
                title: "2. Penawaran Biaya",
                description:
                  "Kami menghitung estimasi biaya secara terbuka sesuai jarak dan tingkat kesulitan.",
              },
              {
                title: "3. Penjemputan",
                description:
                  "Armada terdekat diberangkatkan dengan perlengkapan yang sesuai kebutuhan.",
              },
              {
                title: "4. Serah Terima",
                description:
                  "Unit diserahkan di titik tujuan disertai pemeriksaan kondisi akhir.",
              },
            ].map((step, i) => (
              <FeatureCard
                key={step.title}
                icon={advantages[i].icon}
                title={step.title}
                description={step.description}
              />
            ))}
          </Stagger>
        </Container>
      </section>

      <CTASection
        title="Diskusikan kebutuhan pengangkutan Anda"
        description="Kirimkan detail unit dan tujuan pengiriman, dan kami akan menyiapkan penawaran terbaik untuk Anda."
      />
    </>
  );
}
