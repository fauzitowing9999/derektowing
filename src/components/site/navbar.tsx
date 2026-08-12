import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, Truck, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { ActionAnchor } from "./action";
import { navItems, site, whatsappUrl } from "./site-config";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open ? "glass-nav py-2" : "bg-transparent py-4",
      )}
    >
      <Container className="flex items-center justify-between">
        <Link to="/" className="group flex items-center gap-3" aria-label={site.name}>
          <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-soft transition-transform duration-300 group-hover:scale-105">
            <Truck className="size-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-foreground">
              {site.name}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Towing &amp; Heavy Haulage
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative px-4 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-primary-deep"
            >
              {item.label}
              {isActive(item.to) ? (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ActionAnchor
            href={`tel:${site.phone}`}
            variant="ghost"
            size="sm"
            aria-label={`Telepon ${site.phone}`}
          >
            <Phone className="size-4" />
            {site.phone}
          </ActionAnchor>
          <ActionAnchor
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
          >
            Konsultasi Gratis
          </ActionAnchor>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          className="flex size-11 items-center justify-center rounded-xl border border-border bg-background/70 text-foreground lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                    isActive(item.to)
                      ? "bg-primary-soft text-primary-deep"
                      : "text-foreground hover:bg-muted",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <ActionAnchor
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3"
              >
                Konsultasi Gratis
              </ActionAnchor>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
