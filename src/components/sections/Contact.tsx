import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "sending" | "done";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  // ── Decision point ────────────────────────────────────────────────
  // Right now this just shows an optimistic success state. Swap the body
  // for however you want to actually deliver the message — a mailto: link,
  // a fetch() to your form endpoint (Formspree / Resend / your API), etc.
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // TODO(you): send `form` somewhere. Placeholder success below.
    await new Promise((r) => setTimeout(r, 600));
    setStatus("done");
  }
  // ──────────────────────────────────────────────────────────────────

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-surface px-[clamp(22px,4.5vw,80px)] py-[clamp(64px,9vw,120px)] transition-colors duration-500"
    >
      <Reveal className="max-w-[760px]">
        <h2 className="font-head m-0 text-[clamp(34px,6.4vw,68px)] font-extrabold leading-[0.98] tracking-[-0.03em] text-heading">
          Let's build
          <br />
          something good.
        </h2>
        <p className="mt-[22px] max-w-[480px] text-pretty text-[clamp(16px,2.2vw,18px)] leading-[1.6] text-muted">
          Tell me about your brand and what you want to ship — I'll reply with a
          plan and a rough timeline. Or book a call to map it live.
        </p>

        <form onSubmit={handleSubmit} className="mt-[34px] max-w-[560px]">
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              required
              placeholder="Your name"
              value={form.name}
              onChange={update("name")}
              aria-label="Your name"
            />
            <Input
              required
              type="email"
              placeholder="you@email.com"
              value={form.email}
              onChange={update("email")}
              aria-label="Your email"
            />
          </div>
          <Textarea
            required
            placeholder="What are you building?"
            value={form.message}
            onChange={update("message")}
            aria-label="Your message"
            className="mt-3"
          />
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Button type="submit" size="lg" disabled={status === "sending"}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={status}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center gap-2"
                >
                  {status === "done" ? (
                    <>
                      Message sent <Check className="h-[18px] w-[18px]" />
                    </>
                  ) : status === "sending" ? (
                    "Sending…"
                  ) : (
                    <>
                      Send message <ArrowRight className="h-[18px] w-[18px]" />
                    </>
                  )}
                </motion.span>
              </AnimatePresence>
            </Button>
            <span className="text-sm text-muted2">
              Prefer to talk?{" "}
              <a
                href="mailto:hello@meimei.studio"
                className="font-semibold text-heading no-underline"
              >
                Email me →
              </a>
            </span>
          </div>
        </form>
      </Reveal>

      {/* Footer */}
      <div className="mt-[clamp(48px,7vw,88px)] flex flex-wrap items-center justify-between gap-4 border-t border-line pt-[26px]">
        <div className="font-serif-display text-[19px] font-semibold text-text">
          MeiMei <span className="italic text-heading">Portfolio</span>
        </div>
        <div className="text-[13px] text-muted3">
          © 2026 · Create · Automate · Deliver
        </div>
      </div>
    </section>
  );
}
