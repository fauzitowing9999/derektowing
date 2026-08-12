import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ActionButton } from "./action";

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Nama minimal 2 karakter" })
    .max(100, { message: "Nama maksimal 100 karakter" }),
  email: z
    .string()
    .trim()
    .email({ message: "Format email tidak valid" })
    .max(255, { message: "Email maksimal 255 karakter" }),
  phone: z
    .string()
    .trim()
    .min(8, { message: "Nomor telepon minimal 8 digit" })
    .max(20, { message: "Nomor telepon maksimal 20 digit" })
    .regex(/^[0-9+\-\s()]+$/, { message: "Nomor telepon hanya boleh berisi angka" }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Pesan minimal 10 karakter" })
    .max(1000, { message: "Pesan maksimal 1000 karakter" }),
});

type Field = keyof z.infer<typeof schema>;

const fields: { name: Field; label: string; type: string; placeholder: string }[] = [
  { name: "name", label: "Nama Lengkap", type: "text", placeholder: "Nama Anda" },
  { name: "email", label: "Email", type: "email", placeholder: "nama@perusahaan.com" },
  { name: "phone", label: "Nomor Telepon", type: "tel", placeholder: "08xxxxxxxxxx" },
];

export function ContactForm() {
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const inputClass =
    "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40 transition-colors";

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(values);
    if (!result.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as Field;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      toast.error("Mohon periksa kembali data yang Anda isi.");
      return;
    }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setValues({ name: "", email: "", phone: "", message: "" });
      toast.success("Terima kasih! Pesan Anda telah kami terima.", {
        description: "Tim kami akan menghubungi Anda dalam waktu 1x24 jam.",
      });
    }, 700);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {fields.map((f) => (
        <div key={f.name}>
          <label
            htmlFor={`contact-${f.name}`}
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            {f.label}
          </label>
          <input
            id={`contact-${f.name}`}
            name={f.name}
            type={f.type}
            placeholder={f.placeholder}
            value={values[f.name]}
            onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
            aria-invalid={Boolean(errors[f.name])}
            aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
            className={inputClass}
          />
          {errors[f.name] ? (
            <p id={`${f.name}-error`} className="mt-1.5 text-xs text-destructive">
              {errors[f.name]}
            </p>
          ) : null}
        </div>
      ))}

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          Pesan
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Ceritakan kebutuhan pengangkutan Anda"
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputClass} resize-none`}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      <ActionButton type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Mengirim..." : "Kirim Pesan"}
      </ActionButton>
    </form>
  );
}
