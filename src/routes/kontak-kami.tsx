import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { ContactForm } from "@/components/site/contact-form";
import { CTASection } from "@/components/site/cta-section";
import { site, whatsappUrl } from "@/components/site/site-config";

const title = "Kontak Kami — Fauzi Towing";
const description =
  "Hubungi Fauzi Towing melalui telepon, WhatsApp, atau email. Layanan derek dan alat berat siaga 24 jam dari Depok, Jawa Barat.";

export const Route = createFileRoute("/kontak-kami")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/kontak-kami" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/kontak-kami" }],
  }),
  component: ContactPage,
});

const details = [
  { icon: MapPin, label: "Alamat", value: site.address, href: undefined },
  { icon: Phone, label: "Telepon", value: site.phone, href: `tel:${site.phone}` },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: site.phone,
    href: whatsappUrl,
  },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Clock, label: "Jam Operasional", value: site.hours, href: undefined },
];

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontak Kami"
        title="Kami siap membantu, kapan pun Anda membutuhkan"
        description="Sampaikan kebutuhan Anda melalui kanal berikut. Tim kami akan merespons dengan cepat dan memberikan solusi yang paling sesuai."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal direction="left">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Informasi perusahaan
            </h2>
            <ul className="mt-8 space-y-6">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary-deep">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="mt-1 block text-sm font-medium text-foreground transition-colors hover:text-primary-deep"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm leading-relaxed text-foreground">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 overflow-hidden rounded-3xl border border-border shadow-soft">
              <iframe
                title="Peta lokasi Fauzi Towing"
                src="https://www.google.com/maps?q=-6.282101,106.556480&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft sm:p-10">
              <h2 className="text-2xl font-bold text-foreground">Kirim pesan</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Isi formulir berikut dan tim kami akan menghubungi Anda kembali.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title="Butuh bantuan segera?"
        description="Untuk situasi darurat, hubungi jalur WhatsApp kami agar permintaan Anda diproses lebih cepat."
      />
    </>
  );
}
