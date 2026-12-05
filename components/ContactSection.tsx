'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  ContactFormInput,
  RESIDENCES,
  validateContactForm,
} from '@/lib/havenly';
import SplitHeading from './SplitHeading';

export interface ContactPrefillPayload {
  trigger: number;
  inquiryType: string;
  residenceInterest: string;
  message: string;
}

interface ContactSectionProps {
  prefillPayload?: ContactPrefillPayload;
}

interface SubmissionReceipt {
  referenceCode: string;
  fullName: string;
  email: string;
  inquiryType: string;
  residenceInterest: string;
}

export default function ContactSection({
  prefillPayload,
}: ContactSectionProps) {
  const [form, setForm] = useState<ContactFormInput>({
    fullName: '',
    email: '',
    inquiryType: prefillPayload?.inquiryType || 'Private Property Viewing',
    residenceInterest: prefillPayload?.residenceInterest || '',
    preferredDate: '',
    message: prefillPayload?.message || '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const handleFieldChange = (
    field: keyof ContactFormInput,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(
            data.error || 'Could not send your inquiry. Please try again.'
          );
        }
        return;
      }

      setReceipt({
        referenceCode: data.referenceCode,
        fullName: data.summary.fullName,
        email: data.summary.email,
        inquiryType: data.summary.inquiryType,
        residenceInterest: data.summary.residenceInterest,
      });
      setErrors({});
      setForm({
        fullName: '',
        email: '',
        inquiryType: 'Private Property Viewing',
        residenceInterest: '',
        preferredDate: '',
        message: '',
      });
    } catch {
      setServerError('Network error while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FAF9F7] py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Advisory Information */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7A7A75]">
              PRIVATE ADVISORY
            </p>
            <div id="contact-heading" className="mt-2.5">
              <SplitHeading
                as="h2"
                lines={['Begin a quiet', 'conversation']}
                className="font-serif text-[38px] sm:text-[48px] font-normal leading-[0.98] tracking-[-0.02em] text-[#1A1A18]"
              />
            </div>

            <p className="mt-4 text-[14.5px] leading-[1.65] text-[#4E4E4A]">
              Share the kind of light, neighborhood pace, or residence you have
              in mind. A Havenly property advisor responds within one business
              day with private dossiers and viewing availability.
            </p>

            <div className="mt-8 space-y-4 pt-6 border-t border-[#1A1A18]/10 text-[14px] text-[#3F3F3C]">
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#1A1A18] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:advisory@havenlyhomes.com"
                  className="hover:underline underline-offset-4"
                >
                  advisory@havenlyhomes.com
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#1A1A18] shrink-0" aria-hidden="true" />
                <a
                  href="tel:+12125550194"
                  className="tabular-nums hover:underline underline-offset-4"
                >
                  +1 (212) 555-0194
                </a>
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#1A1A18] shrink-0" aria-hidden="true" />
                <span>Milan · Palma · New York Private Salons</span>
              </p>
            </div>
          </div>

          {/* Right Form or Confirmation Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[16px] border border-[#1A1A18]/10 bg-[#F4F4F2] p-6 sm:p-8">
              {receipt ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-6 space-y-4"
                >
                  <div className="inline-flex items-center gap-2 text-[#1A1A18]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    <span className="text-[12px] font-semibold uppercase tracking-[0.12em]">
                      Inquiry Received · {receipt.referenceCode}
                    </span>
                  </div>

                  <h3 className="font-serif text-[32px] leading-tight text-[#1A1A18]">
                    Thank you, {receipt.fullName}.
                  </h3>

                  <p className="text-[14.5px] leading-[1.6] text-[#454541]">
                    Your request for{' '}
                    <span className="font-semibold text-[#1A1A18]">
                      {receipt.inquiryType}
                    </span>{' '}
                    ({receipt.residenceInterest}) has been logged. Confirmation
                    details have been prepared for{' '}
                    <span className="font-medium text-[#1A1A18]">
                      {receipt.email}
                    </span>
                    .
                  </p>

                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-2 inline-flex min-h-[42px] items-center rounded-md bg-[#1A1A18] px-5 py-2.5 text-[13.5px] font-medium text-[#FAF9F7] hover:bg-[#33332F] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-[13px] font-medium text-[#1A1A18]"
                      >
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) =>
                          handleFieldChange('fullName', e.target.value)
                        }
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder="Clara Moreau"
                        className={`mt-1.5 w-full min-h-[44px] rounded-md border bg-[#FAF9F7] px-3.5 py-2.5 text-[14px] text-[#1A1A18] placeholder:text-[#8E8E88] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1A1A18] ${
                          errors.fullName
                            ? 'border-red-700'
                            : 'border-[#1A1A18]/15'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[12px] font-medium text-red-800">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-medium text-[#1A1A18]"
                      >
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) =>
                          handleFieldChange('email', e.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        placeholder="clara@example.com"
                        className={`mt-1.5 w-full min-h-[44px] rounded-md border bg-[#FAF9F7] px-3.5 py-2.5 text-[14px] text-[#1A1A18] placeholder:text-[#8E8E88] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1A1A18] ${
                          errors.email
                            ? 'border-red-700'
                            : 'border-[#1A1A18]/15'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] font-medium text-red-800">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-inquiryType"
                        className="block text-[13px] font-medium text-[#1A1A18]"
                      >
                        Inquiry Type <span aria-hidden="true">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <select
                          id="contact-inquiryType"
                          name="inquiryType"
                          value={form.inquiryType}
                          onChange={(e) =>
                            handleFieldChange('inquiryType', e.target.value)
                          }
                          aria-invalid={Boolean(errors.inquiryType)}
                          className="w-full min-h-[44px] appearance-none rounded-md border border-[#1A1A18]/15 bg-[#FAF9F7] pl-3.5 pr-9 py-2.5 text-[14px] text-[#1A1A18] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1A1A18] cursor-pointer"
                        >
                          <option value="Private Property Viewing">
                            Private Property Viewing
                          </option>
                          <option value="Lifestyle Home Search">
                            Lifestyle Home Search
                          </option>
                          <option value="List a Character Home">
                            List a Character Home
                          </option>
                          <option value="General Advisory">
                            General Advisory
                          </option>
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#575753]"
                          aria-hidden="true"
                        />
                      </div>
                      {errors.inquiryType && (
                        <p className="mt-1 text-[12px] font-medium text-red-800">
                          {errors.inquiryType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-residence"
                        className="block text-[13px] font-medium text-[#1A1A18]"
                      >
                        Residence of Interest
                      </label>
                      <div className="relative mt-1.5">
                        <select
                          id="contact-residence"
                          name="residenceInterest"
                          value={form.residenceInterest}
                          onChange={(e) =>
                            handleFieldChange(
                              'residenceInterest',
                              e.target.value
                            )
                          }
                          className="w-full min-h-[44px] appearance-none rounded-md border border-[#1A1A18]/15 bg-[#FAF9F7] pl-3.5 pr-9 py-2.5 text-[14px] text-[#1A1A18] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1A1A18] cursor-pointer"
                        >
                          <option value="">Open to recommendations</option>
                          {RESIDENCES.map((res) => (
                            <option key={res.id} value={res.title}>
                              {res.title} — {res.location}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#575753]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-[13px] font-medium text-[#1A1A18]"
                    >
                      Preferred Viewing Window (Optional)
                    </label>
                    <input
                      id="contact-date"
                      name="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) =>
                        handleFieldChange('preferredDate', e.target.value)
                      }
                      className="mt-1.5 w-full sm:w-64 min-h-[44px] rounded-md border border-[#1A1A18]/15 bg-[#FAF9F7] px-3.5 py-2.5 text-[14px] text-[#1A1A18] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1A1A18]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-medium text-[#1A1A18]"
                    >
                      Tell us what makes a place feel like home{' '}
                      <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        handleFieldChange('message', e.target.value)
                      }
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Morning terrace light, walkable village cafes, coastal proximity, or preferred timeline..."
                      className={`mt-1.5 w-full rounded-md border bg-[#FAF9F7] px-3.5 py-2.5 text-[14px] text-[#1A1A18] placeholder:text-[#8E8E88] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1A1A18] ${
                        errors.message
                          ? 'border-red-700'
                          : 'border-[#1A1A18]/15'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-[12px] font-medium text-red-800">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <p
                      role="alert"
                      className="rounded-md border border-red-700/30 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-800"
                    >
                      {serverError}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#1A1A18] px-6 py-3 text-[14px] font-medium text-[#FAF9F7] transition-colors hover:bg-[#33332F] disabled:opacity-60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A18]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {submitting ? 'Sending Inquiry...' : 'Submit Request'}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
