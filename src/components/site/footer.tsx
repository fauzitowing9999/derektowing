import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Truck, Youtube } from "lucide-react";
import { Container } from "./container";
import { navItems, site, whatsappUrl } from "./site-config";

const services = [
  "Derek Mobil, Truk & Bus",
  "Pengangkutan Alat Konstruksi",
  "Mobilisasi Alat Berat",
  "Bantuan Darurat 24 Jam",
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="lg:pr-6">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground">
              <Truck className="size-6" />
            </span>
            <span className="text-base font-extrabold tracking-tight text-foreground">
              {site.name}
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Mitra terpercaya untuk layanan derek kendaraan dan mobilisasi alat berat.
            Armada modern, operator bersertifikat, dan respons cepat di seluruh Jawa,
            Bali, dan Sumatra.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary-soft hover:text-primary-deep"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Tautan cepat">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-foreground">
            Tautan Cepat
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="transition-colors hover:text-primary-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-foreground">
            Layanan
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {services.map((s) => (
              <li key={s}>
                <Link to="/layanan" className="transition-colors hover:text-primary-deep">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-foreground">
            Hubungi Kami
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{site.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
              <a href={`tel:${site.phone}`} className="hover:text-primary-deep">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-primary-deep">
                {site.email}
              </a>
            </li>
          </ul>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full bg-primary-soft px-5 py-2.5 text-sm font-semibold text-primary-deep transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            WhatsApp 24 Jam
          </a>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>{site.hours}</p>
        </Container>
      </div>
    </footer>
  );
}
