"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/common/Button";
import {
  buildWhatsAppHref,
  WhatsAppIcon,
} from "@/components/common/WhatsAppButton";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

interface RfqFormData {
  // 1. Company Information
  companyName: string;
  contactName: string;
  businessEmail: string;
  phone: string;
  website: string;
  // 2. Product Requirements
  productCategory: string;
  productName: string;
  quantity: string;
  unit: string;
  // 3. Shipping Requirements
  destinationCountry: string;
  destinationPort: string;
  incoterms: string;
  shipmentDate: string;
  // 4. Additional Requirements
  certificationRequirements: string;
  packagingRequirements: string;
  additionalComments: string;
}

type RfqErrors = Partial<Record<keyof RfqFormData, string>>;

const INITIAL_DATA: RfqFormData = {
  companyName: "",
  contactName: "",
  businessEmail: "",
  phone: "",
  website: "",
  productCategory: "",
  productName: "",
  quantity: "",
  unit: "40ft Reefer Container",
  destinationCountry: "",
  destinationPort: "",
  incoterms: "FOB — Free On Board",
  shipmentDate: "",
  certificationRequirements: "",
  packagingRequirements: "",
  additionalComments: "",
};

const PRODUCT_CATEGORIES = [
  "Frozen Foods (Taste n Pick)",
  "Spices & Agricultural Produce (Vanameya)",
  "Frozen & Pantry Mixed Container",
  "Private Label / Contract Sourcing",
] as const;

const QUANTITY_UNITS = [
  "20ft Reefer Container",
  "40ft Reefer Container",
  "20ft Dry Container",
  "40ft Dry Container",
  "Metric Tons (MT)",
  "Pallets",
  "Cartons / Cases",
  "Kilograms (kg)",
] as const;

const INCOTERMS_OPTIONS = [
  "FOB — Free On Board",
  "CIF — Cost, Insurance & Freight",
  "CFR — Cost & Freight",
  "EXW — Ex Works",
] as const;

function validateRfq(data: RfqFormData): RfqErrors {
  const errors: RfqErrors = {};

  if (!data.companyName.trim()) {
    errors.companyName = "Company name is required.";
  }
  if (!data.contactName.trim()) {
    errors.contactName = "Contact name is required.";
  }
  if (!data.businessEmail.trim()) {
    errors.businessEmail = "Business email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.businessEmail.trim())) {
    errors.businessEmail = "Please enter a valid business email address.";
  }
  if (!data.phone.trim()) {
    errors.phone = "Phone or WhatsApp number is required.";
  }
  if (
    data.website.trim() &&
    !/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i.test(data.website.trim())
  ) {
    errors.website = "Please enter a valid website domain or URL.";
  }

  if (!data.productCategory.trim()) {
    errors.productCategory = "Please select a product category.";
  }
  if (!data.productName.trim()) {
    errors.productName = "Product name is required.";
  }
  if (!data.quantity.trim() || Number(data.quantity) <= 0) {
    errors.quantity = "Please enter a valid quantity greater than zero.";
  }
  if (!data.unit.trim()) {
    errors.unit = "Please select a quantity unit.";
  }

  if (!data.destinationCountry.trim()) {
    errors.destinationCountry = "Destination country is required.";
  }
  if (!data.destinationPort.trim()) {
    errors.destinationPort = "Destination port is required.";
  }
  if (!data.incoterms.trim()) {
    errors.incoterms = "Please select preferred Incoterms.";
  }

  return errors;
}

const INPUT_BASE =
  "w-full rounded-md border bg-light-surface px-4 py-2.5 font-body text-body-md text-charcoal transition-colors focus:outline-none focus:ring-2";

function inputClass(hasError: boolean) {
  return cn(
    INPUT_BASE,
    hasError
      ? "border-accent focus:border-accent focus:ring-accent/30"
      : "border-border-subtle focus:border-light-primary focus:ring-light-primary/20"
  );
}

interface SectionHeaderProps {
  step: string;
  title: string;
  description: string;
}

function FormSectionHeader({ step, title, description }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-1 border-b border-border-subtle pb-3">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex items-center justify-center rounded-full bg-light-primary/10 px-2.5 py-0.5 font-label text-[11px] uppercase tracking-wider text-light-primary">
          {step}
        </span>
        <h3 className="font-headline text-headline-md text-light-primary">
          {title}
        </h3>
      </div>
      <p className="font-body text-body-sm text-slate-muted">{description}</p>
    </div>
  );
}

export function ContactRfqForm() {
  const [formData, setFormData] = useState<RfqFormData>(INITIAL_DATA);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<RfqErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitOutcome, setSubmitOutcome] = useState<{
    data: RfqFormData;
    delivered: boolean;
    notice?: string;
  } | null>(null);

  function updateField<K extends keyof RfqFormData>(
    key: K,
    value: RfqFormData[K]
  ) {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateRfq(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitOutcome(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "rfq",
          honeypot,
          ...formData,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        error?: string;
      };

      if (response.ok && result.delivered) {
        setSubmitOutcome({
          data: formData,
          delivered: true,
        });
      } else {
        setSubmitOutcome({
          data: formData,
          delivered: false,
          notice:
            result.error ||
            "Automated email delivery is not configured yet. Please send your prepared RFQ using Email or WhatsApp below.",
        });
      }
    } catch {
      setSubmitOutcome({
        data: formData,
        delivered: false,
        notice:
          "Network error while sending automatically. You can dispatch your prepared RFQ directly via Email or WhatsApp below.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitOutcome) {
    const validatedSubmission = submitOutcome.data;
    const summaryText = [
      "COMPANY INFORMATION",
      `Company Name: ${validatedSubmission.companyName}`,
      `Contact Name: ${validatedSubmission.contactName}`,
      `Business Email: ${validatedSubmission.businessEmail}`,
      `Phone / WhatsApp: ${validatedSubmission.phone}`,
      `Website: ${validatedSubmission.website || "Not provided"}`,
      "",
      "PRODUCT REQUIREMENTS",
      `Category: ${validatedSubmission.productCategory}`,
      `Product Name: ${validatedSubmission.productName}`,
      `Quantity: ${validatedSubmission.quantity} ${validatedSubmission.unit}`,
      "",
      "SHIPPING REQUIREMENTS",
      `Destination Country: ${validatedSubmission.destinationCountry}`,
      `Destination Port: ${validatedSubmission.destinationPort}`,
      `Incoterms: ${validatedSubmission.incoterms}`,
      `Target Shipment Date: ${validatedSubmission.shipmentDate || "Flexible"}`,
      "",
      "ADDITIONAL REQUIREMENTS",
      `Certification Requirements: ${validatedSubmission.certificationRequirements || "None specified"}`,
      `Packaging Requirements: ${validatedSubmission.packagingRequirements || "Standard export packaging"}`,
      `Additional Comments: ${validatedSubmission.additionalComments || "None"}`,
    ].join("\n");

    const mailtoHref = `mailto:${SITE_CONFIG.emails.procurement}?subject=${encodeURIComponent(
      `Trade RFQ — ${validatedSubmission.companyName} (${validatedSubmission.productName})`
    )}&body=${encodeURIComponent(summaryText)}`;

    const whatsappHref = buildWhatsAppHref(
      `New Trade RFQ from ${validatedSubmission.companyName}:\nProduct: ${validatedSubmission.productName} (${validatedSubmission.quantity} ${validatedSubmission.unit})\nDestination: ${validatedSubmission.destinationPort}, ${validatedSubmission.destinationCountry} (${validatedSubmission.incoterms})\nContact: ${validatedSubmission.contactName} · ${validatedSubmission.businessEmail}`
    );

    return (
      <div
        id="rfq-success"
        role="status"
        className="bg-light-surface border border-light-primary rounded-card p-6 sm:p-8 flex flex-col gap-5"
      >
        <div className="flex items-start gap-3 text-light-primary">
          <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <h3 className="font-headline text-headline-lg text-light-primary">
              {submitOutcome.delivered
                ? "Trade RFQ Sent to Our Trade Desk"
                : "Trade RFQ Validated & Prepared"}
            </h3>
            <p className="font-body text-body-md text-charcoal">
              {submitOutcome.delivered
                ? `Thank you, ${validatedSubmission.contactName}. Your structured enquiry has been emailed to our trade desk, and our Kochi team will respond to ${validatedSubmission.businessEmail}.`
                : submitOutcome.notice}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border border-border-subtle rounded-lg p-5 font-body text-body-sm text-slate-muted">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
              Company
            </span>
            <p className="text-charcoal font-medium">
              {validatedSubmission.companyName}
            </p>
            <p>
              {validatedSubmission.contactName} · {validatedSubmission.businessEmail}
            </p>
            <p>{validatedSubmission.phone}</p>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
              Product &amp; Volume
            </span>
            <p className="text-charcoal font-medium">
              {validatedSubmission.productName}
            </p>
            <p>{validatedSubmission.productCategory}</p>
            <p>
              {validatedSubmission.quantity} {validatedSubmission.unit}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
              Destination &amp; Terms
            </span>
            <p className="text-charcoal font-medium">
              {validatedSubmission.destinationPort}, {validatedSubmission.destinationCountry}
            </p>
            <p>{validatedSubmission.incoterms}</p>
            {validatedSubmission.shipmentDate ? (
              <p>Target shipment: {validatedSubmission.shipmentDate}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
              Compliance &amp; Packaging
            </span>
            <p>
              Certifications:{" "}
              {validatedSubmission.certificationRequirements || "Standard export"}
            </p>
            <p>
              Packaging:{" "}
              {validatedSubmission.packagingRequirements || "Standard export packaging"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          {!submitOutcome.delivered ? (
            <Button href={mailtoHref} variant="secondary" withArrow>
              Send via Email ({SITE_CONFIG.emails.procurement})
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
              {submitOutcome.delivered
                ? "Follow Up on WhatsApp"
                : "Send via WhatsApp"}
            </span>
          </a>
          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmitOutcome(null)}
          >
            Edit RFQ
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setFormData(INITIAL_DATA);
              setSubmitOutcome(null);
            }}
          >
            Start New Enquiry
          </Button>
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form
      id="rfq-inquiry-form"
      className="flex flex-col gap-9"
      onSubmit={handleSubmit}
      noValidate
    >
      <input
        type="text"
        name="website_confirm"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
      />
      {errorCount > 0 ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-accent bg-light-surface px-4 py-3 font-body text-body-sm text-accent"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Please complete or correct the {errorCount} highlighted required field
            {errorCount > 1 ? "s" : ""} below before continuing.
          </span>
        </div>
      ) : null}

      {/* SECTION 1 — COMPANY INFORMATION */}
      <fieldset className="flex flex-col gap-5 min-w-0">
        <FormSectionHeader
          step="01"
          title="Company Information"
          description="Organization details and primary commercial contact for this trade enquiry."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-company"
              className="font-label text-label-md text-charcoal"
            >
              Company Name *
            </label>
            <input
              id="rfq-company"
              type="text"
              required
              autoComplete="organization"
              value={formData.companyName}
              onChange={(e) => updateField("companyName", e.target.value)}
              aria-invalid={Boolean(errors.companyName)}
              aria-describedby={errors.companyName ? "rfq-company-error" : undefined}
              className={inputClass(Boolean(errors.companyName))}
            />
            {errors.companyName ? (
              <span id="rfq-company-error" className="font-body text-body-sm text-accent">
                {errors.companyName}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-name"
              className="font-label text-label-md text-charcoal"
            >
              Contact Name *
            </label>
            <input
              id="rfq-name"
              type="text"
              required
              autoComplete="name"
              value={formData.contactName}
              onChange={(e) => updateField("contactName", e.target.value)}
              aria-invalid={Boolean(errors.contactName)}
              aria-describedby={errors.contactName ? "rfq-name-error" : undefined}
              className={inputClass(Boolean(errors.contactName))}
            />
            {errors.contactName ? (
              <span id="rfq-name-error" className="font-body text-body-sm text-accent">
                {errors.contactName}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-email"
              className="font-label text-label-md text-charcoal"
            >
              Business Email *
            </label>
            <input
              id="rfq-email"
              type="email"
              required
              autoComplete="email"
              value={formData.businessEmail}
              onChange={(e) => updateField("businessEmail", e.target.value)}
              aria-invalid={Boolean(errors.businessEmail)}
              aria-describedby={
                errors.businessEmail ? "rfq-email-error" : undefined
              }
              className={inputClass(Boolean(errors.businessEmail))}
            />
            {errors.businessEmail ? (
              <span id="rfq-email-error" className="font-body text-body-sm text-accent">
                {errors.businessEmail}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-phone"
              className="font-label text-label-md text-charcoal"
            >
              Phone / WhatsApp *
            </label>
            <input
              id="rfq-phone"
              type="tel"
              required
              autoComplete="tel"
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "rfq-phone-error" : undefined}
              className={inputClass(Boolean(errors.phone))}
            />
            {errors.phone ? (
              <span id="rfq-phone-error" className="font-body text-body-sm text-accent">
                {errors.phone}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label
              htmlFor="rfq-website"
              className="font-label text-label-md text-charcoal"
            >
              Company Website <span className="font-body text-slate-muted">(Optional)</span>
            </label>
            <input
              id="rfq-website"
              type="url"
              autoComplete="url"
              value={formData.website}
              onChange={(e) => updateField("website", e.target.value)}
              aria-invalid={Boolean(errors.website)}
              aria-describedby={errors.website ? "rfq-website-error" : undefined}
              className={inputClass(Boolean(errors.website))}
            />
            {errors.website ? (
              <span id="rfq-website-error" className="font-body text-body-sm text-accent">
                {errors.website}
              </span>
            ) : null}
          </div>
        </div>
      </fieldset>

      {/* SECTION 2 — PRODUCT REQUIREMENTS */}
      <fieldset className="flex flex-col gap-5 min-w-0">
        <FormSectionHeader
          step="02"
          title="Product Requirements"
          description="Target product line, item specification, and estimated order volume."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-category"
              className="font-label text-label-md text-charcoal"
            >
              Product Category *
            </label>
            <select
              id="rfq-category"
              required
              value={formData.productCategory}
              onChange={(e) => updateField("productCategory", e.target.value)}
              aria-invalid={Boolean(errors.productCategory)}
              aria-describedby={
                errors.productCategory ? "rfq-category-error" : undefined
              }
              className={inputClass(Boolean(errors.productCategory))}
            >
              <option value="" disabled>
                Select category
              </option>
              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.productCategory ? (
              <span id="rfq-category-error" className="font-body text-body-sm text-accent">
                {errors.productCategory}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-product-name"
              className="font-label text-label-md text-charcoal"
            >
              Product Name *
            </label>
            <input
              id="rfq-product-name"
              type="text"
              required
              value={formData.productName}
              onChange={(e) => updateField("productName", e.target.value)}
              aria-invalid={Boolean(errors.productName)}
              aria-describedby={
                errors.productName ? "rfq-product-name-error" : undefined
              }
              className={inputClass(Boolean(errors.productName))}
            />
            {errors.productName ? (
              <span id="rfq-product-name-error" className="font-body text-body-sm text-accent">
                {errors.productName}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-quantity"
              className="font-label text-label-md text-charcoal"
            >
              Quantity *
            </label>
            <input
              id="rfq-quantity"
              type="number"
              min="1"
              step="any"
              required
              value={formData.quantity}
              onChange={(e) => updateField("quantity", e.target.value)}
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={errors.quantity ? "rfq-quantity-error" : undefined}
              className={inputClass(Boolean(errors.quantity))}
            />
            {errors.quantity ? (
              <span id="rfq-quantity-error" className="font-body text-body-sm text-accent">
                {errors.quantity}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-unit"
              className="font-label text-label-md text-charcoal"
            >
              Unit *
            </label>
            <select
              id="rfq-unit"
              required
              value={formData.unit}
              onChange={(e) => updateField("unit", e.target.value)}
              aria-invalid={Boolean(errors.unit)}
              aria-describedby={errors.unit ? "rfq-unit-error" : undefined}
              className={inputClass(Boolean(errors.unit))}
            >
              {QUANTITY_UNITS.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
            {errors.unit ? (
              <span id="rfq-unit-error" className="font-body text-body-sm text-accent">
                {errors.unit}
              </span>
            ) : null}
          </div>
        </div>
      </fieldset>

      {/* SECTION 3 — SHIPPING REQUIREMENTS */}
      <fieldset className="flex flex-col gap-5 min-w-0">
        <FormSectionHeader
          step="03"
          title="Shipping Requirements"
          description="Destination port details, trade terms, and desired dispatch timeline."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-country"
              className="font-label text-label-md text-charcoal"
            >
              Destination Country *
            </label>
            <input
              id="rfq-country"
              type="text"
              required
              autoComplete="country-name"
              value={formData.destinationCountry}
              onChange={(e) => updateField("destinationCountry", e.target.value)}
              aria-invalid={Boolean(errors.destinationCountry)}
              aria-describedby={
                errors.destinationCountry ? "rfq-country-error" : undefined
              }
              className={inputClass(Boolean(errors.destinationCountry))}
            />
            {errors.destinationCountry ? (
              <span id="rfq-country-error" className="font-body text-body-sm text-accent">
                {errors.destinationCountry}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-port"
              className="font-label text-label-md text-charcoal"
            >
              Destination Port *
            </label>
            <input
              id="rfq-port"
              type="text"
              required
              value={formData.destinationPort}
              onChange={(e) => updateField("destinationPort", e.target.value)}
              aria-invalid={Boolean(errors.destinationPort)}
              aria-describedby={
                errors.destinationPort ? "rfq-port-error" : undefined
              }
              className={inputClass(Boolean(errors.destinationPort))}
            />
            {errors.destinationPort ? (
              <span id="rfq-port-error" className="font-body text-body-sm text-accent">
                {errors.destinationPort}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-incoterms"
              className="font-label text-label-md text-charcoal"
            >
              Incoterms *
            </label>
            <select
              id="rfq-incoterms"
              required
              value={formData.incoterms}
              onChange={(e) => updateField("incoterms", e.target.value)}
              aria-invalid={Boolean(errors.incoterms)}
              aria-describedby={
                errors.incoterms ? "rfq-incoterms-error" : undefined
              }
              className={inputClass(Boolean(errors.incoterms))}
            >
              {INCOTERMS_OPTIONS.map((term) => (
                <option key={term} value={term}>
                  {term}
                </option>
              ))}
            </select>
            {errors.incoterms ? (
              <span id="rfq-incoterms-error" className="font-body text-body-sm text-accent">
                {errors.incoterms}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-shipment-date"
              className="font-label text-label-md text-charcoal"
            >
              Target Shipment Date{" "}
              <span className="font-body text-slate-muted">(Optional)</span>
            </label>
            <input
              id="rfq-shipment-date"
              type="date"
              value={formData.shipmentDate}
              onChange={(e) => updateField("shipmentDate", e.target.value)}
              className={inputClass(false)}
            />
          </div>
        </div>
      </fieldset>

      {/* SECTION 4 — ADDITIONAL REQUIREMENTS */}
      <fieldset className="flex flex-col gap-5 min-w-0">
        <FormSectionHeader
          step="04"
          title="Additional Requirements"
          description="Regulatory compliance needs, packaging specifications, and sample notes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-certifications"
              className="font-label text-label-md text-charcoal"
            >
              Certification Requirements{" "}
              <span className="font-body text-slate-muted">(Optional)</span>
            </label>
            <input
              id="rfq-certifications"
              type="text"
              value={formData.certificationRequirements}
              onChange={(e) =>
                updateField("certificationRequirements", e.target.value)
              }
              className={inputClass(false)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rfq-packaging"
              className="font-label text-label-md text-charcoal"
            >
              Packaging Requirements{" "}
              <span className="font-body text-slate-muted">(Optional)</span>
            </label>
            <input
              id="rfq-packaging"
              type="text"
              value={formData.packagingRequirements}
              onChange={(e) =>
                updateField("packagingRequirements", e.target.value)
              }
              className={inputClass(false)}
            />
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label
              htmlFor="rfq-comments"
              className="font-label text-label-md text-charcoal"
            >
              Additional Comments{" "}
              <span className="font-body text-slate-muted">(Optional)</span>
            </label>
            <textarea
              id="rfq-comments"
              rows={4}
              value={formData.additionalComments}
              onChange={(e) => updateField("additionalComments", e.target.value)}
              className={inputClass(false)}
            />
          </div>
        </div>
      </fieldset>

      <div className="pt-2 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-body text-body-sm text-slate-muted max-w-md">
          Our Kochi trade desk prepares a structured quotation and documentation checklist based on your enquiry. Supporting specification sheets can be attached once dispatched via email.
        </p>
        <Button
          type="submit"
          variant="primary"
          withArrow={!isSubmitting}
          disabled={isSubmitting}
          className="shrink-0 w-full sm:w-auto"
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Submitting RFQ…</span>
            </span>
          ) : (
            "Submit Trade RFQ"
          )}
        </Button>
      </div>
    </form>
  );
}
