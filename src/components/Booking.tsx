"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { config, eventTypes, budgetRanges } from "@/config";
import FadeUp from "@/components/FadeUp";
import SectionHeading from "@/components/SectionHeading";
import { btnPrimary, inputBase } from "@/lib/styles";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().min(1, "Email is required.").email("Enter a valid email."),
  phone: z.string().optional(),
  eventDate: z.string().optional(),
  location: z.string().optional(),
  eventType: z.string().min(1, "Select an event type."),
  budget: z.string().optional(),
  message: z.string().optional(),
  // Honeypot — must stay empty; bots that fill it fail validation silently.
  _gotcha: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

const labelCls = "mb-1.5 block font-body text-sm text-sand/80";
const errCls = "mt-1 text-xs text-error";

export default function Booking() {
  const [sent, setSent] = useState(false);
  const [networkError, setNetworkError] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      eventDate: "",
      location: "",
      eventType: "",
      budget: "",
      message: "",
      _gotcha: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setNetworkError(false);
    try {
      const res = await fetch(config.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setSent(true);
        reset();
      } else {
        setNetworkError(true);
      }
    } catch {
      setNetworkError(true);
    }
  };

  return (
    <section id="book" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <FadeUp>
          <SectionHeading eyebrow="Bookings" title="Book EDN" />
          <p className="mt-5 text-lg leading-relaxed text-sand/85">
            Clubs, rooftops, private events, weddings — Vancouver, Montréal, and
            anywhere with a dance floor.
          </p>
        </FadeUp>

        <FadeUp className="mt-10">
          {sent ? (
            <div
              role="status"
              className="flex flex-col items-center gap-4 rounded-xl border border-amber/30 bg-espresso/40 p-10 text-center"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber text-night">
                <Check size={26} />
              </span>
              <p className="text-lg text-sand">
                Request sent — EDN will get back to you within 48 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="relative space-y-5"
            >
              {/* Honeypot */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden"
              >
                <label htmlFor="_gotcha">Leave this field empty</label>
                <input
                  id="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("_gotcha")}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelCls}>
                    Name <span className="text-amber">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={inputBase}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p id="name-error" className={errCls}>
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className={labelCls}>
                    Email <span className="text-amber">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputBase}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p id="email-error" className={errCls}>
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className={labelCls}>
                    Phone <span className="text-sand/40">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputBase}
                    {...register("phone")}
                  />
                </div>

                <div>
                  <label htmlFor="eventDate" className={labelCls}>
                    Event date
                  </label>
                  <input
                    id="eventDate"
                    type="date"
                    className={`${inputBase} [color-scheme:dark]`}
                    {...register("eventDate")}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="location" className={labelCls}>
                  City / venue
                </label>
                <input
                  id="location"
                  type="text"
                  placeholder="e.g. Vancouver — rooftop"
                  className={inputBase}
                  {...register("location")}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="eventType" className={labelCls}>
                    Event type <span className="text-amber">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="eventType"
                      aria-invalid={!!errors.eventType}
                      aria-describedby={
                        errors.eventType ? "eventType-error" : undefined
                      }
                      className={`${inputBase} [color-scheme:dark] appearance-none pr-10`}
                      {...register("eventType")}
                    >
                      <option value="">Select…</option>
                      {eventTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sand/50"
                    />
                  </div>
                  {errors.eventType && (
                    <p id="eventType-error" className={errCls}>
                      {errors.eventType.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="budget" className={labelCls}>
                    Budget range <span className="text-sand/40">(optional)</span>
                  </label>
                  <div className="relative">
                    <select
                      id="budget"
                      className={`${inputBase} [color-scheme:dark] appearance-none pr-10`}
                      {...register("budget")}
                    >
                      <option value="">Select…</option>
                      {budgetRanges.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sand/50"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className={labelCls}>
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell EDN about your event, vibe, timing…"
                  className={`${inputBase} resize-y`}
                  {...register("message")}
                />
              </div>

              {networkError && (
                <p role="alert" className="text-sm text-error">
                  Something went wrong sending your request. Please try again, or
                  email us directly below.
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`${btnPrimary} w-full sm:w-auto`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  "Send request"
                )}
              </button>
            </form>
          )}
        </FadeUp>

        <p className="mt-6 text-sm text-sand/60">
          Prefer email?{" "}
          <a
            href={`mailto:${config.contact.bookingEmail}`}
            className="text-amber underline-offset-4 hover:underline"
          >
            {config.contact.bookingEmail}
          </a>
        </p>
      </div>
    </section>
  );
}
