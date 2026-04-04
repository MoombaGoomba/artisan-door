"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FadeUp } from "@/components/AnimatedSection";
import { submitQuoteRequest } from "./action";

interface QuoteForm {
  name: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  doorSize: string;
  referral: string;
  message: string;
}

const serviceOptions = [
  "New Door Install",
  "Spring or Cable Repair",
  "Opener Install",
  "Tune-Up",
  "Commercial Job",
  "Not Sure",
];

const doorSizeOptions = [
  "Single (8-9 ft)",
  "Double (16 ft)",
  "Oversized/Commercial",
  "Not Sure",
];

const referralOptions = [
  "Google",
  "Yard Sign",
  "Referral",
  "Drove Past a Job",
  "Other",
];

const serviceAreas = [
  "Mason",
  "Montgomery",
  "Indian Hill",
  "Hyde Park",
  "West Chester",
  "Loveland",
  "Lebanon",
  "Morrow",
  "Monroe",
  "Cincinnati",
];

const inputClass =
  "w-full bg-charcoal border border-white/10 text-warm-white font-body text-sm px-4 py-3 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-colors placeholder:text-warm-white/30";
const selectClass =
  "w-full bg-charcoal border border-white/10 text-warm-white font-body text-sm px-4 py-3 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 transition-colors appearance-none";
const labelClass =
  "font-heading text-xs uppercase tracking-wider text-warm-white/60 mb-2 block";
const errorClass = "text-red-400 text-xs font-body mt-1";

export function ContactContent() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteForm>();

  const onSubmit = async (data: QuoteForm) => {
    setSubmitting(true);
    setSubmitError("");

    try {
      const result = await submitQuoteRequest(data);
      if (result.success) {
        router.push("/thank-you");
      } else {
        setSubmitError(result.error || "Something went wrong.");
      }
    } catch {
      setSubmitError("Something went wrong. Please call us at (513) 202-4719.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 bg-obsidian">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeUp>
            <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold mb-4">
              Contact Us
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-light text-warm-white">
              Get your free quote.
            </h1>
            <p className="mt-4 text-warm-white/50 font-body text-lg">
              We respond within 1 hour during business hours.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Split Layout */}
      <section className="py-16 bg-obsidian">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Left Info */}
            <div className="lg:col-span-2">
              <FadeUp>
                <div className="space-y-8">
                  <div>
                    <h3 className="font-heading text-sm uppercase tracking-wider text-gold mb-2">
                      Phone
                    </h3>
                    <a
                      href="tel:5132024719"
                      className="font-body text-warm-white text-lg hover:text-gold transition-colors"
                    >
                      (513) 202-4719
                    </a>
                  </div>

                  <div>
                    <h3 className="font-heading text-sm uppercase tracking-wider text-gold mb-2">
                      Hours
                    </h3>
                    <p className="font-body text-warm-white/70 text-sm">
                      Mon&ndash;Sat 7AM&ndash;7PM
                    </p>
                    <p className="font-body text-warm-white/40 text-xs mt-1">
                      Emergency calls answered 24/7
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-sm uppercase tracking-wider text-gold mb-2">
                      Service Area
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {serviceAreas.map((area) => (
                        <span
                          key={area}
                          className="font-body text-warm-white/50 text-xs bg-charcoal px-3 py-1"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Google Maps placeholder */}
                  <div className="aspect-video bg-charcoal flex items-center justify-center">
                    <p className="font-body text-warm-white/20 text-sm">
                      Google Maps Embed
                    </p>
                  </div>
                </div>
              </FadeUp>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-3">
              <FadeUp delay={0.1}>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        className={inputClass}
                        placeholder="Your name"
                        {...register("name", { required: "Name is required" })}
                      />
                      {errors.name && (
                        <p className={errorClass}>{errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        Phone *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        className={inputClass}
                        placeholder="(555) 123-4567"
                        {...register("phone", { required: "Phone is required" })}
                      />
                      {errors.phone && (
                        <p className={errorClass}>{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={inputClass}
                      placeholder="you@email.com"
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Invalid email",
                        },
                      })}
                    />
                    {errors.email && (
                      <p className={errorClass}>{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="address" className={labelClass}>
                      Address / City *
                    </label>
                    <input
                      id="address"
                      type="text"
                      className={inputClass}
                      placeholder="123 Main St, Mason, OH"
                      {...register("address", {
                        required: "Address is required",
                      })}
                    />
                    {errors.address && (
                      <p className={errorClass}>{errors.address.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="service" className={labelClass}>
                        Service Needed
                      </label>
                      <select
                        id="service"
                        className={selectClass}
                        {...register("service")}
                      >
                        <option value="">Select...</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="doorSize" className={labelClass}>
                        Door Size
                      </label>
                      <select
                        id="doorSize"
                        className={selectClass}
                        {...register("doorSize")}
                      >
                        <option value="">Select...</option>
                        {doorSizeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="referral" className={labelClass}>
                      How did you hear about us?
                    </label>
                    <select
                      id="referral"
                      className={selectClass}
                      {...register("referral")}
                    >
                      <option value="">Select...</option>
                      {referralOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Message (optional)
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className={inputClass}
                      placeholder="Tell us about your project..."
                      {...register("message")}
                    />
                  </div>

                  {submitError && (
                    <div className="bg-red-900/20 border border-red-400/30 p-4 text-red-300 text-sm font-body">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full font-heading text-sm uppercase tracking-wider bg-gold text-obsidian px-8 py-4 hover:bg-gold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting
                      ? "Sending..."
                      : "Request My Free Quote \u2192"}
                  </button>
                </form>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      <div className="h-16 md:h-0" />
    </>
  );
}
