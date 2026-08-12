import { motion } from "framer-motion";
import { Container } from "./container";
import { ActionAnchor, ActionLink } from "./action";
import { whatsappUrl } from "./site-config";

export function CTASection({
  title = "Butuh penanganan cepat hari ini?",
  description = "Tim koordinasi kami siap merespons permintaan Anda kurang dari lima menit, kapan pun dan di mana pun lokasi kendaraan atau unit Anda berada.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-primary px-7 py-14 text-center shadow-lift sm:px-16 sm:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 size-72 rounded-full bg-primary-foreground/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-10 size-80 rounded-full bg-primary-foreground/10 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight text-primary-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              {description}
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ActionLink to="/kontak-kami" variant="onDark" size="lg">
                Kontak Kami
              </ActionLink>
              <ActionAnchor
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlineOnDark"
                size="lg"
              >
                WhatsApp
              </ActionAnchor>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
