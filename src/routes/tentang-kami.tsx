import { createFileRoute } from "@tanstack/react-router";
import { Compass, Target } from "lucide-react";
import aboutImage from "@/assets/banner_2.jpeg";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal, Stagger } from "@/components/site/reveal";
import { FeatureCard } from "@/components/site/cards";
import { CTASection } from "@/components/site/cta-section";
import { advantages, stats, values } from "@/components/site/content";

const title = "Tentang Kami — Fauzi Towing";
const description =
  "Mengenal Fauzi Towing: penyedia jasa derek kendaraan dan mobilisasi alat berat dengan armada modern, tim profesional, dan komitmen keselamatan.";

export const Route = createFileRoute("/tentang-kami")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/tentang-kami" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/tentang-kami" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang Kami"
        title="Membangun kepercayaan lewat setiap perjalanan"
        description="Kami hadir sebagai mitra pengangkutan yang dapat diandalkan bagi pemilik kendaraan pribadi, perusahaan logistik, dan kontraktor proyek di berbagai wilayah Indonesia."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="left">
            <div className="overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={aboutImage}
                alt="Armada derek dan trailer Fauzi Towing"
                loading="lazy"
                width={1400}
                height={1000}
                className="aspect-[7/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="right">
            <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              Sekilas perusahaan
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Fauzi Towing adalah penyedia layanan derek dan pengangkutan yang melayani
                beragam jenis kendaraan serta unit alat berat. Jangkauan operasional kami
                mencakup Jabodetabek, Jawa Barat, Jawa Tengah, Jawa Timur, Bali, hingga
                Sumatra.
              </p>
              <p>
                Kami memahami bahwa keandalan dan keamanan adalah inti dari setiap proses
                pemindahan unit — baik dalam situasi darurat maupun kebutuhan rutin.
                Karena itu, armada kami dilengkapi peralatan modern dan dioperasikan oleh
                tim yang terlatih menghadapi berbagai kondisi lapangan.
              </p>
              <p>
                Dengan respons yang cepat, pelayanan yang ramah, serta unit yang selalu
                siaga, kami berupaya menjadikan setiap pengalaman pelanggan berjalan
                tenang dan tanpa kejutan biaya.
              </p>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-surface p-5">
                  <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-extrabold text-primary-deep">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal direction="left" className="rounded-3xl border border-border bg-card p-9 shadow-soft">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary-deep">
              <Compass className="size-6" />
            </span>
            <h2 className="mt-5 text-2xl font-bold text-foreground">Visi</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Menjadi penyedia layanan derek dan mobilisasi alat berat paling tepercaya di
              Indonesia, yang dikenal karena kecepatan, keselamatan, dan integritasnya.
            </p>
          </Reveal>
          <Reveal direction="right" className="rounded-3xl border border-border bg-card p-9 shadow-soft">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary-deep">
              <Target className="size-6" />
            </span>
            <h2 className="mt-5 text-2xl font-bold text-foreground">Misi</h2>
            <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
              <li>Menyediakan layanan siaga 24 jam dengan waktu respons yang terukur.</li>
              <li>Menjaga kondisi armada dan peralatan sesuai standar keselamatan kerja.</li>
              <li>Mengembangkan kompetensi tim melalui pelatihan berkelanjutan.</li>
              <li>Memberikan penawaran biaya yang transparan dan wajar.</li>
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="Nilai Perusahaan"
            title="Prinsip yang memandu cara kami bekerja"
            description="Empat nilai ini menjadi acuan setiap keputusan operasional kami di lapangan."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <FeatureCard key={v.title} {...v} />
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="Mengapa Memilih Kami"
            title="Alasan pelanggan kembali mempercayakan unitnya"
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
