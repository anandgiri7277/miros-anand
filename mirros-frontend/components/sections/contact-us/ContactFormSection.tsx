"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { CmsHeading } from "@/components/ui/CmsHeading";
import { getStoredUtmParams } from "@/lib/utm";
import type { ContactFormContent, ContactFormFieldConfig } from "@/types/content";

interface ContactFormSectionProps {
  content: ContactFormContent;
}

type FormValues = Record<ContactFormFieldConfig["id"], string>;
type FormErrors = Partial<Record<ContactFormFieldConfig["id"], string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  phone: "",
  message: "",
};

function validateForm(values: FormValues, fields: ContactFormFieldConfig[]): FormErrors {
  const nextErrors: FormErrors = {};

  for (const field of fields) {
    const val = values[field.id].trim();

    if (field.required && !val) {
      nextErrors[field.id] = `Please enter your ${field.label.toLowerCase()}.`;
      continue;
    }

    if (field.id === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (field.id === "phone" && val && val.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
  }

  return nextErrors;
}

export function ContactFormSection({ content }: ContactFormSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameField = content.fields.find((f) => f.id === "name");
  const emailField = content.fields.find((f) => f.id === "email");
  const subjectField = content.fields.find((f) => f.id === "subject");
  const phoneField = content.fields.find((f) => f.id === "phone");
  const messageField = content.fields.find((f) => f.id === "message");

  function handleChange(id: ContactFormFieldConfig["id"], value: string) {
    setValues((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: undefined }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateForm(values, content.fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    const utmParams = getStoredUtmParams();
    const cmsBaseUrl = process.env.NEXT_PUBLIC_CMS_API_URL;
    if (cmsBaseUrl) {
      try {
        await fetch(`${cmsBaseUrl.replace(/\/$/, "")}/contact-inquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, ...utmParams }),
        });
      } catch {
        // Fallback silently if CMS endpoint is unreachable
      }
    }

    fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "contact-us-form",
        ...values,
        ...utmParams,
      }),
    }).catch(() => {});

    setErrors({});
    setSubmitted(true);
    setValues(INITIAL_VALUES);
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
  }

  function renderField(field: ContactFormFieldConfig) {
    const error = errors[field.id];
    const errorId = `${field.id}-error`;
    const baseControlClasses = `w-full font-secondary font-normal text-input text-ink-primary placeholder:text-ink-placeholder transition-colors duration-150 focus:outline-none ${
      error
        ? "bg-surface-page border border-[#e5322d] focus:border-[#e5322d]"
        : "bg-surface-input border border-transparent hover:border-[#b0b0b0] focus:bg-surface-page focus:border-stroke-action-primary"
    }`;

    return (
      <div key={field.id} className="flex flex-col gap-space-8">
        <label htmlFor={`contact-${field.id}`} className="sr-only">
          {field.label}
        </label>
        {field.type === "textarea" ? (
          <textarea
            id={`contact-${field.id}`}
            name={field.id}
            value={values[field.id]}
            onChange={(e) => handleChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={`${baseControlClasses} h-[160px] min-h-[160px] resize-y px-space-16 py-space-12`}
          />
        ) : (
          <input
            id={`contact-${field.id}`}
            type={field.type}
            name={field.id}
            value={values[field.id]}
            onChange={(e) => handleChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={`${baseControlClasses} h-[48px] px-space-16`}
          />
        )}
        {error && (
          <p
            id={errorId}
            role="alert"
            className="font-secondary text-[13px] leading-[20px] text-[#e5322d]"
          >
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-1 min-w-0 flex-col gap-space-32 lg:gap-space-40">
      <div className="flex flex-col gap-space-16">
        <p className="font-secondary font-semibold text-[12px] leading-[18px] tracking-[1.8px] lg:text-eyebrow uppercase text-ink-accent">
          {content.eyebrow}
        </p>
        <CmsHeading
          as={content.headingTag}
          defaultAs="h2"
          className="font-primary font-light text-[32px] leading-[37px] lg:text-h2 text-ink-primary"
        >
          {content.heading}
        </CmsHeading>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-space-32 lg:gap-space-40"
      >
        <div className="flex flex-col gap-[20px] lg:gap-space-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] lg:gap-space-32">
            {nameField && renderField(nameField)}
            {emailField && renderField(emailField)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] lg:gap-space-32">
            {subjectField && renderField(subjectField)}
            {phoneField && renderField(phoneField)}
          </div>
          {messageField && renderField(messageField)}
        </div>

        {submitted && (
          <div
            role="status"
            aria-live="polite"
            className="border border-stroke-action-primary bg-[#f5f8f3] px-space-20 py-space-16"
          >
            <p className="font-primary text-[20px] leading-[26px] text-ink-primary">
              {content.successTitle}
            </p>
            <p className="mt-space-4 font-secondary text-body-md text-ink-secondary">
              {content.successMessage}
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-space-16 lg:gap-space-24">
          <Button type="submit" variant="primary" className="w-full sm:w-[210px]">
            {content.submitLabel}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={handleReset}
            className="w-full sm:w-[210px]"
          >
            {content.resetLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}
