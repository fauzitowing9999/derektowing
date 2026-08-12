import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { staggerItem } from "./reveal";
import { ActionAnchor } from "./action";
import { whatsappUrl } from "./site-config";

export function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group rounded-3xl border border-border bg-card p-7 shadow-soft transition-shadow duration-300 hover:shadow-lift"
    >
      <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary-deep transition-colors duration-300 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
        <Icon className="size-6" />
      </span>
      <h3 className="mt-5 text-lg font-bold text-foreground">{title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </motion.article>
  );
}

export function ServiceCard({
  icon: Icon,
  index,
  title,
  description,
  points,
  withCta = false,
}: {
  icon: LucideIcon;
  index: number;
  title: string;
  description: string;
  points?: string[];
  withCta?: boolean;
}) {
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 250, damping: 22 }}
      className="group flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-soft transition-shadow duration-300 hover:shadow-lift"
    >
      <div className="flex items-start justify-between">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-soft">
          <Icon className="size-7" />
        </span>
        <span className="text-4xl font-extrabold text-primary-soft transition-colors duration-300 group-hover:text-primary/40">
          {String(index).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-6 text-xl font-bold text-foreground">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {points?.length ? (
        <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
          {points.map((p) => (
            <li key={p} className="flex gap-2">
              <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {withCta ? (
        <ActionAnchor
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="soft"
          size="sm"
          className="mt-7 w-full"
        >
          Hubungi Kami
        </ActionAnchor>
      ) : null}
    </motion.article>
  );
}
