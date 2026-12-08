"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Loader2, X } from "lucide-react";
import { Button } from "@/components/common/Button";
import {
  buildWhatsAppHref,
  WhatsAppIcon,
} from "@/components/common/WhatsAppButton";
import { SITE_CONFIG } from "@/config/site";

interface OpenInquiryOptions {
  subject?: string;
  showAreaSelect?: boolean;
}

interface InquiryContextValue {
  openInquiryModal: (options?: OpenInquiryOptions) => void;
  closeInquiryModal: () => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function useInquiryModal(): InquiryContextValue {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error("useInquiryModal must be used within InquiryModalProvider");
  }
  return ctx;
}

export function InquiryModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showAreaSelect, setShowAreaSelect] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("Food Exports");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<{
    delivered: boolean;
    notice?: string;
  } | null>(null);

  const openInquiryModal = useCallback((options?: OpenInquiryOptions) => {
    setOutcome(null);
    setError(null);
    setShowAreaSelect(options?.showAreaSelect ?? true);
    if (options?.subject) {
      setMessage(`Trade inquiry regarding: ${options.subject}`);
    } else {
      setMessage("");
    }
    setIsOpen(true);
  }, []);

  const closeInquiryModal = useCallback(() => {
    setIsOpen(false);
    setOutcome(null);
    setError(null);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeInquiryModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeInquiryModal]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, business email, and inquiry message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid business email address.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "quick-inquiry",
          honeypot,
          name: trimmedName,
          email: trimmedEmail,
          area: showAreaSelect ? area : undefined,
          message: trimmedMessage,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        delivered?: boolean;
        error?: string;
      };

      if (response.ok && result.delivered) {
        setOutcome({ delivered: true });
      } else {
        setOutcome({
          delivered: false,
          notice:
            result.error ||
            "Automated server email delivery is not configured yet. Please send your inquiry via Email or WhatsApp below.",
        });
      }
    } catch {
      setOutcome({
        delivered: false,
        notice:
          "Network error while sending automatically. You can send your inquiry directly via Email or WhatsApp below.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const mailtoHref = `mailto:${SITE_CONFIG.emails.general}?subject=${encodeURIComponent(
    `Trade Inquiry from ${name.trim() || "Partner"}`
  )}&body=${encodeURIComponent(
    `Name & Company: ${name}\nEmail: ${email}\n${
      showAreaSelect ? `Area of Interest: ${area}\n` : ""
    }\n${message}`
  )}`;

  const whatsappHref = buildWhatsAppHref(
    `Trade Inquiry from ${name.trim() || "Partner"} (${email.trim()}):\n${
      showAreaSelect ? `Interest: ${area}\n` : ""
    }${message.trim()}`
  );

  return (
    <InquiryContext.Provider value={{ openInquiryModal, closeInquiryModal }}>
      {children}

      {isOpen ? (
        <div
          id="inquiry-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeInquiryModal();
          }}
        >
          <div className="bg-light-surface text-light-on-surface border border-border-subtle rounded-card max-w-lg w-full p-6 sm:p-8 flex flex-col gap-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                  Global Trade Inquiry
                </p>
                <h3
                  id="modal-title"
                  className="font-display text-display-md-mobile text-light-primary"
                >
                  Start a Conversation
                </h3>
              </div>
              <button
                type="button"
                onClick={closeInquiryModal}
                aria-label="Close inquiry dialog"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-border-subtle bg-white text-light-primary hover:bg-light-surface-container cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {!outcome ? (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
                <input
                  type="text"
                  name="company_confirm"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                />
                {error ? (
                  <p
                    role="alert"
                    className="rounded-sm border border-accent bg-white px-4 py-2.5 font-body text-body-sm text-accent"
                  >
                    {error}
                  </p>
                ) : null}

                <div className="flex flex-col gap-1">
                  <label htmlFor="inq-name" className="font-label text-label-md text-charcoal">
                    Name &amp; Company
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name and organization"
                    className="rounded-sm border border-border-subtle bg-white px-4 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="inq-email" className="font-label text-label-md text-charcoal">
                    Business Email
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="rounded-sm border border-border-subtle bg-white px-4 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                {showAreaSelect ? (
                  <div className="flex flex-col gap-1">
                    <label htmlFor="inq-area" className="font-label text-label-md text-charcoal">
                      Area of Interest
                    </label>
                    <select
                      id="inq-area"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="rounded-sm border border-border-subtle bg-white px-4 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    >
                      <option>Food Exports</option>
                      <option>Imports &amp; Global Sourcing</option>
                      <option>Taste n Pick / Vanameya Distribution</option>
                      <option>Global Business Solutions</option>
                    </select>
                  </div>
                ) : null}

                <div className="flex flex-col gap-1">
                  <label htmlFor="inq-msg" className="font-label text-label-md text-charcoal">
                    {showAreaSelect ? "Message" : "Product / Inquiry Details"}
                  </label>
                  <textarea
                    id="inq-msg"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your target market or inquiry details"
                    className="rounded-sm border border-border-subtle bg-white px-4 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className="mt-2 w-full"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending Inquiry…</span>
                    </span>
                  ) : (
                    "Send Trade Inquiry"
                  )}
                </Button>
              </form>
            ) : (
              <div className="bg-white border border-light-primary rounded-card p-5 flex flex-col gap-4">
                <p className="font-body text-body-md text-light-primary">
                  {outcome.delivered
                    ? `Thank you, ${name.trim()}. Your trade inquiry has been sent to our team, and we will reply to ${email.trim()}.`
                    : outcome.notice}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {!outcome.delivered ? (
                    <Button href={mailtoHref} variant="secondary" withArrow>
                      Open in Email
                    </Button>
                  ) : null}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-md bg-[#1E8E5A] hover:bg-[#166E45] text-white font-label text-label-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>
                      {outcome.delivered ? "Message on WhatsApp" : "Send via WhatsApp"}
                    </span>
                  </a>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setOutcome(null)}
                  >
                    Edit Inquiry
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </InquiryContext.Provider>
  );
}
