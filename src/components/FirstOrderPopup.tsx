import { useState, useEffect, useCallback } from "react";
import { X, Copy, Check } from "lucide-react";
import { getSupabase } from "@/integrations/supabase/lazy";
import { useCartStore } from "@/stores/cartStore";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n/dictionaries";

const SESSION_KEY_DISMISSED = "attimo_popup_dismissed";
const DISCOUNT_CODE = "FIRSTPRESS";

export const FirstOrderPopup = ({ locale = DEFAULT_LOCALE }: { locale?: Locale }) => {
  const t = getDict(locale).firstOrderPopup;
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY_DISMISSED) === "true") return;
    const timer = setTimeout(() => {
      if (useCartStore.getState().items.length > 0) return;
      setVisible(true);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = useCallback(() => {
    setVisible(false);
    sessionStorage.setItem(SESSION_KEY_DISMISSED, "true");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting || !agreed) return;

    setSubmitting(true);
    try {
      const supabase = await getSupabase();
      // Fire both API calls in parallel
      await Promise.all([
        supabase.functions.invoke("add-brevo-contact", {
          body: { email: email.trim() },
        }),
        supabase.functions.invoke("send-discount-email", {
          body: { email: email.trim() },
        }),
      ]);

      sessionStorage.setItem(SESSION_KEY_DISMISSED, "true");
      setSubmitted(true);
    } catch (err) {
      console.error("Popup submit error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(DISCOUNT_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
      style={{ animation: "popupFadeIn 0.35s ease-out" }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Popup */}
      <div
        className="relative w-full max-w-md rounded-xl p-8 shadow-2xl"
        style={{
          backgroundColor: "#1B4229",
          animation: "popupSlideUp 0.35s ease-out",
        }}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
          aria-label={t.closeAria}
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <h2
              className="text-white mb-2"
              style={{
                fontFamily: "UDC Working Man Sans, sans-serif",
                fontSize: "clamp(1.35rem, 2.5vw, 1.75rem)",
                lineHeight: 1.2,
              }}
            >
              {t.heading}
            </h2>
            <p
              className="mb-6"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: "clamp(0.9rem, 1.1vw, 1.05rem)",
                color: "hsl(45, 25%, 80%)",
              }}
            >
              {t.subtitle}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                required
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg px-4 py-3 text-olive-dark placeholder:text-olive-medium/50 focus:outline-none focus:ring-2 focus:ring-gold-rich"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontSize: "clamp(0.9rem, 1vw, 1rem)",
                  backgroundColor: "hsl(45, 25%, 97%)",
                }}
              />
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-2 border-white/30 flex-shrink-0 appearance-none checked:bg-white checked:border-white relative after:content-['✓'] after:absolute after:inset-0 after:flex after:items-center after:justify-center after:text-[color:var(--ink)] after:text-xs after:font-bold after:hidden checked:after:block"
                />
                <span
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    fontSize: "0.75rem",
                    color: "hsl(45, 25%, 70%)",
                    lineHeight: 1.4,
                  }}
                >
                  {t.consent}
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting || !agreed}
                className="w-full rounded-lg py-3 font-semibold transition-all disabled:opacity-40"
                style={{
                  fontFamily: "UDC Working Man Sans, sans-serif",
                  fontSize: "clamp(0.95rem, 1.1vw, 1.1rem)",
                  backgroundColor: "#CDDB2D",
                  color: "#1B4229",
                }}
              >
                {submitting ? t.submitting : t.submit}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-2">
            <p
              className="mb-1"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: "0.9rem",
                color: "hsl(45, 25%, 80%)",
              }}
            >
              {t.successApply}
            </p>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span
                className="tracking-widest text-white"
                style={{
                  fontFamily: "UDC Working Man Sans, sans-serif",
                  fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                }}
              >
                {DISCOUNT_CODE}
              </span>
              <button
                onClick={handleCopy}
                className="rounded-md p-2 transition-colors"
                style={{
                  backgroundColor: "color-mix(in srgb, var(--ink) 60%, transparent)",
                  color: copied ? "#CDDB2D" : "hsl(45, 25%, 80%)",
                }}
                aria-label={t.copyAria}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
            <p
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: "0.85rem",
                color: "hsl(45, 25%, 65%)",
              }}
            >
              {t.successInbox}
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes popupFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popupSlideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
};
