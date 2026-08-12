import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import heroImage from "@/assets/hero-abstract.jpg";
import aboutImage from "@/assets/banner_1.jpeg";
import aboutImage2 from "@/assets/benner_3.jpeg";
import { Container } from "@/components/site/container";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal, Stagger } from "@/components/site/reveal";
import { FeatureCard, ServiceCard } from "@/components/site/cards";
import { CTASection } from "@/components/site/cta-section";
import { ActionAnchor, ActionLink } from "@/components/site/action";
import { advantages, services, stats } from "@/components/site/content";
import { whatsappUrl } from "@/components/site/site-config";

const title = "Fauzi Towing — Jasa Derek & Mobilisasi Alat Berat 24 Jam";
const description =
  "Layanan derek mobil, truk, bus, dan alat berat 24 jam dengan armada modern, operator berpengalaman, serta respons cepat di Jawa, Bali, dan Sumatra.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-25"
        >
          <img
            src={heroImage}
            alt=""
            width={1600}
            height={1200}
            className="size-full object-cover"
          />
        </div>
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-deep">
              Siaga 24 Jam
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
              Mobilitas Anda Tetap Berjalan,{" "}
              <span className="text-gradient-primary">Kapan Pun Dibutuhkan</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Fauzi Towing menghadirkan layanan derek kendaraan dan mobilisasi alat
              berat berstandar profesional. Dari penanganan darurat di jalan tol hingga
              pengiriman unit proyek antarprovinsi, kami menjaga setiap unit tiba dengan
              aman dan tepat waktu.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ActionLink to="/layanan" size="lg">
                Lihat Layanan Kami
                <ArrowRight className="size-4" />
              </ActionLink>
              <ActionAnchor
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
              >
                <PhoneCall className="size-4" />
                Konsultasi Sekarang
              </ActionAnchor>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-3xl font-extrabold text-primary-deep">
                      {s.value}
                    </span>
                    <span className="mt-1 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <img
                src={aboutImage}
                alt="Armada derek Fauzi Towing di fasilitas operasional"
                width={1400}
                height={1000}
                className="aspect-[7/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 max-w-[16rem] rounded-2xl border border-border bg-card p-5 shadow-soft">
              <p className="text-sm font-bold text-foreground">Respons di bawah 5 menit</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Pusat koordinasi kami memproses permintaan Anda segera setelah masuk.
              </p>
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="left" className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={aboutImage2}
                alt="Unit derek dan trailer siap beroperasi"
                loading="lazy"
                width={1400}
                height={1000}
                className="aspect-[7/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="right" className="order-1 lg:order-2">
            <span className="inline-flex items-center rounded-full bg-primary-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-deep">
              Tentang Kami
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              Mitra pengangkutan yang dipercaya lintas industri
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Berawal dari layanan derek kendaraan ringan, kami berkembang menjadi
              penyedia solusi pengangkutan menyeluruh untuk kendaraan komersial, alat
              konstruksi, dan mesin industri. Setiap penugasan ditangani dengan prosedur
              keselamatan yang terukur dan komunikasi yang transparan.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                "Armada terawat dengan pemeriksaan berkala",
                "Operator bersertifikat dan berpengalaman",
                "Jangkauan Jabodetabek hingga lintas pulau",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <ActionLink to="/tentang-kami" variant="outline" className="mt-9">
              Selengkapnya
              <ArrowRight className="size-4" />
            </ActionLink>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="Layanan Unggulan"
            title="Solusi pengangkutan untuk setiap skala kebutuhan"
            description="Tiga lini layanan utama kami dirancang untuk menangani kendaraan pribadi, armada komersial, hingga unit proyek berkapasitas besar."
          />
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard
                key={s.title}
                icon={s.icon}
                index={i + 1}
                title={s.title}
                description={s.description}
              />
            ))}
          </Stagger>
          <Reveal className="mt-12 text-center">
            <ActionLink to="/layanan" variant="outline" size="lg">
              Lihat Semua Layanan
              <ArrowRight className="size-4" />
            </ActionLink>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="Mengapa Memilih Kami"
            title="Standar layanan yang konsisten, dari awal hingga serah terima"
            description="Kami membangun kepercayaan melalui kecepatan respons, kejelasan biaya, dan penanganan yang aman pada setiap unit."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a) => (
              <FeatureCard key={a.title} {...a} />
            ))}
          </Stagger>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
