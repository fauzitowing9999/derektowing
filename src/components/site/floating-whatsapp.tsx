import { motion } from "framer-motion";
import { whatsappUrl } from "./site-config";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.05 2C6.508 2 2 6.477 2 12c0 1.99.585 3.842 1.594 5.398L2 22l4.723-1.556A9.99 9.99 0 0 0 12.05 22C17.592 22 22.1 17.523 22.1 12S17.592 2 12.05 2zm0 18.15c-1.797 0-3.463-.541-4.853-1.47l-.348-.223-3.15 1.037 1.052-3.07-.226-.35A8.145 8.145 0 0 1 3.85 12c0-4.502 3.667-8.15 8.2-8.15 4.532 0 8.2 3.648 8.2 8.15 0 4.501-3.668 8.15-8.2 8.15z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 sm:bottom-7 sm:right-7">
      <motion.span
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="hidden rounded-full bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft sm:block"
      >
        Chat with Us
      </motion.span>
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat dengan kami via WhatsApp"
        title="Chat with Us"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.4, delay: 0.8 },
          scale: { duration: 0.4, delay: 0.8 },
          y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.94 }}
        className="relative flex size-14 items-center justify-center rounded-full bg-[#4ADE80] text-white shadow-lift"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#4ADE80]/30" />
        <WhatsAppIcon className="relative size-7" />
      </motion.a>
    </div>
  );
}