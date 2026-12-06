"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, Loader2 } from "lucide-react";
import { practiceAreas } from "@/lib/data";

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  matterType: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  matterType?: string;
  message?: string;
}

const WHATSAPP_PHONE = "61405555576";
const DISPLAY_PHONE = "+61 405 555 576";


function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    phone: "",
    matterType: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!values.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!values.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!values.phone.trim()) {
      newErrors.phone = "Please enter a contact phone number.";
    } else if (values.phone.trim().length < 8) {
      newErrors.phone = "Please enter a valid contact number.";
    }

    if (!values.matterType) {
      newErrors.matterType = "Please select the relevant practice area.";
    }

    if (!values.message.trim()) {
      newErrors.message = "Please provide brief details of your matter.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear error for field
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const createWhatsAppUrl = (vals: FormValues) => {
    const lines = [
      `*New Case Evaluation Enquiry — Bombay Lawyers*`,
      ``,
      `*Full Name:* ${vals.fullName.trim()}`,
      `*Email Address:* ${vals.email.trim()}`,
      `*Contact Number:* ${vals.phone.trim()}`,
      `*Practice Area:* ${vals.matterType}`,
      ``,
      `*Brief Details of Matter:*`,
      `${vals.message.trim()}`,
    ];
    const text = lines.join("\n");
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    // GA4 key event via Google Tag Manager (Custom Event trigger: contact_form_submit).
    // Only the practice area is sent: no names, emails or phone numbers.
    if (typeof window !== "undefined") {
      const w = window as Window & { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "contact_form_submit",
        form_name: "case_evaluation",
        practice_area: values.matterType,
        contact_method: "whatsapp",
      });
    }

    setIsSubmitting(true);

    const url = createWhatsAppUrl(values);
    setWhatsappUrl(url);

    // Open WhatsApp in a new tab immediately
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setValues({
      fullName: "",
      email: "",
      phone: "",
      matterType: "",
      message: "",
    });
    setErrors({});
    setIsSubmitted(false);
    setWhatsappUrl("");
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-8 sm:p-12 border border-[#B39A6B]/40 shadow-xl text-left animate-in fade-in zoom-in-95 duration-500">
        <div className="w-14 h-14 rounded-full bg-[#25D366]/15 text-[#25D366] flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8 stroke-[2]" />
        </div>

        <span className="text-[11px] uppercase tracking-[0.25em] font-sans font-semibold text-[#B39A6B] block mb-2">
          WHATSAPP ENQUIRY PREPARED
        </span>

        <h3 className="font-serif text-3xl text-[#151515] font-light mb-4">
          Thank you, {values.fullName}.
        </h3>

        <p className="text-sm sm:text-base text-[#555048] font-sans leading-relaxed mb-6">
          Your enquiry regarding{" "}
          <strong className="font-medium text-[#151515]">
            {values.matterType}
          </strong>{" "}
          has been pre-typed for WhatsApp. If WhatsApp didn&apos;t open automatically, please click below to send your message directly to {DISPLAY_PHONE}.
        </p>

        <div className="mb-8">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-sans font-semibold text-xs uppercase tracking-[0.16em] rounded shadow-md transition-all group"
          >
            <WhatsAppIcon className="w-4 h-4 fill-white" />
            <span>Open WhatsApp ({DISPLAY_PHONE})</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <button
          onClick={handleReset}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-sans font-semibold text-[#151515] hover:text-[#B39A6B] transition-colors border-b border-[#151515] hover:border-[#B39A6B] pb-1 cursor-pointer"
        >
          <span>Send Another Enquiry</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white p-8 sm:p-12 border border-[#1A1A1A]/10 shadow-lg text-left"
    >
      <div className="mb-8">
        <h3 className="font-serif text-2xl sm:text-3xl text-[#151515] font-light tracking-tight mb-2">
          Request a Case Evaluation
        </h3>
        <p className="text-xs sm:text-sm text-[#77736B] font-sans">
          Complete the form below to connect directly with our specialized legal practitioners.
        </p>
      </div>

      <div className="space-y-6">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs uppercase tracking-[0.15em] font-sans font-semibold text-[#1A1A1A] mb-2"
          >
            Full Name <span className="text-[#B39A6B]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={handleChange}
            placeholder="e.g. Eleanor Vance"
            className={`w-full px-4 py-3 bg-[#FAF8F4] border ${
              errors.fullName ? "border-red-500" : "border-[#1A1A1A]/15 focus:border-[#B39A6B]"
            } text-sm text-[#1A1A1A] font-sans transition-colors outline-none`}
          />
          {errors.fullName && (
            <p className="text-xs text-red-600 mt-1 font-sans">{errors.fullName}</p>
          )}
        </div>

        {/* Email & Phone 2-Col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="email"
              className="block text-xs uppercase tracking-[0.15em] font-sans font-semibold text-[#1A1A1A] mb-2"
            >
              Email Address <span className="text-[#B39A6B]">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="name@company.com.au"
              className={`w-full px-4 py-3 bg-[#FAF8F4] border ${
                errors.email ? "border-red-500" : "border-[#1A1A1A]/15 focus:border-[#B39A6B]"
              } text-sm text-[#1A1A1A] font-sans transition-colors outline-none`}
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1 font-sans">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-xs uppercase tracking-[0.15em] font-sans font-semibold text-[#1A1A1A] mb-2"
            >
              Contact Number <span className="text-[#B39A6B]">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              placeholder="+61 400 000 000"
              className={`w-full px-4 py-3 bg-[#FAF8F4] border ${
                errors.phone ? "border-red-500" : "border-[#1A1A1A]/15 focus:border-[#B39A6B]"
              } text-sm text-[#1A1A1A] font-sans transition-colors outline-none`}
            />
            {errors.phone && (
              <p className="text-xs text-red-600 mt-1 font-sans">{errors.phone}</p>
            )}
          </div>
        </div>

        {/* Matter Type */}
        <div>
          <label
            htmlFor="matterType"
            className="block text-xs uppercase tracking-[0.15em] font-sans font-semibold text-[#1A1A1A] mb-2"
          >
            Practice Area / Matter Type <span className="text-[#B39A6B]">*</span>
          </label>
          <select
            id="matterType"
            name="matterType"
            value={values.matterType}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-[#FAF8F4] border ${
              errors.matterType ? "border-red-500" : "border-[#1A1A1A]/15 focus:border-[#B39A6B]"
            } text-sm text-[#1A1A1A] font-sans transition-colors outline-none`}
          >
            <option value="">Select practice area...</option>
            {practiceAreas.map((pa) => (
              <option key={pa.id} value={pa.title}>
                {pa.number} - {pa.title}
              </option>
            ))}
            <option value="General Commercial Enquiry">General Commercial Enquiry</option>
          </select>
          {errors.matterType && (
            <p className="text-xs text-red-600 mt-1 font-sans">{errors.matterType}</p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-xs uppercase tracking-[0.15em] font-sans font-semibold text-[#1A1A1A] mb-2"
          >
            Brief Details of Your Matter <span className="text-[#B39A6B]">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={handleChange}
            placeholder="Please outline the nature of your legal matter, key dates, or specific questions..."
            className={`w-full px-4 py-3 bg-[#FAF8F4] border ${
              errors.message ? "border-red-500" : "border-[#1A1A1A]/15 focus:border-[#B39A6B]"
            } text-sm text-[#1A1A1A] font-sans transition-colors outline-none resize-none`}
          />
          {errors.message && (
            <p className="text-xs text-red-600 mt-1 font-sans">{errors.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-8 bg-[#151515] text-[#F5F1E8] font-sans font-semibold tracking-[0.16em] text-xs uppercase hover:bg-[#B39A6B] hover:text-[#151515] transition-luxury shadow-md disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer group"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#B39A6B]" />
                <span>Preparing WhatsApp Message...</span>
              </>
            ) : (
              <>
                <span>Send Enquiry</span>
                <ArrowRight className="w-4 h-4 text-[#B39A6B] group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>

        <p className="text-[11px] text-[#77736B] text-center font-sans">
          Your enquiry will open directly in WhatsApp to send to {DISPLAY_PHONE}.
        </p>
      </div>
    </form>
  );
}
