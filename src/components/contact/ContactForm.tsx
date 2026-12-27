"use client";

import { useState, type FocusEvent, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import { site } from "@/data/site";

type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(field: Field, value: string): string | null {
  const v = value.trim();
  if (field === "name") return v ? null : "Add your name so I know who to reply to.";
  if (field === "email") {
    if (!v) return "Add an email address so I can reply.";
    return EMAIL_PATTERN.test(v) ? null : "That email looks incomplete, e.g. you@company.com.";
  }
  return v.length >= 10 ? null : "Add a few more words about what you need.";
}

const inputClass =
  "w-full rounded-lg border bg-ink-deep px-3.5 py-3 text-base text-ivory placeholder:text-muted";

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  function onBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as Field;
    const error = validate(field, event.target.value);
    setErrors((prev) => ({ ...prev, [field]: error ?? undefined }));
  }

  function onInput(field: Field, value: string) {
    if (errors[field] && !validate(field, value)) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const nextErrors: Partial<Record<Field, string>> = {};
    for (const field of Object.keys(values) as Field[]) {
      const error = validate(field, values[field]);
      if (error) nextErrors[field] = error;
    }
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as Field[])[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // No key configured yet: fall back to the visitor's email app.
    if (!site.web3formsKey) {
      const subject = encodeURIComponent(`Project inquiry from ${values.name}`);
      const body = encodeURIComponent(
        `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `New portfolio message from ${values.name}`,
          from_name: "Portfolio website",
          botcheck: data.get("botcheck") ? true : "",
          ...values,
        }),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("Send failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const fieldProps = (field: Field) => ({
    name: field,
    onBlur,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    className: cn(
      inputClass,
      errors[field]
        ? "border-danger"
        : "border-field-rule focus:border-gold",
    ),
  });

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-2 text-sm text-danger">
        {errors[field]}
      </p>
    ) : null;

  const labelClass = "mb-2 block font-medium";

  if (status === "sent") {
    return (
      <div role="status">
        <h3 className="text-xl font-semibold">Message sent</h3>
        <p className="mt-2 text-muted">Thanks for writing. I usually reply within a day.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-link mt-5 cursor-pointer py-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div>
        <form onSubmit={handleSubmit} noValidate className="grid gap-5">
          {/* Honeypot: hidden from people, bots fill it in */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={labelClass}>
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                onInput={(e) => onInput("name", e.currentTarget.value)}
                {...fieldProps("name")}
              />
              {fieldError("name")}
            </div>
            <div>
              <label htmlFor="contact-email" className={labelClass}>
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                onInput={(e) => onInput("email", e.currentTarget.value)}
                {...fieldProps("email")}
              />
              {fieldError("email")}
            </div>
          </div>
          <div>
            <label htmlFor="contact-message" className={labelClass}>
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              onInput={(e) => onInput("message", e.currentTarget.value)}
              {...fieldProps("message")}
              className={cn(fieldProps("message").className, "min-h-32 resize-y")}
            />
            {fieldError("message")}
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-gold w-full disabled:cursor-wait disabled:opacity-70 sm:w-fit"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </form>
        <div aria-live="polite">
          {status === "error" ? (
            <p className="mt-4 text-danger">
              {"The message didn't go through. Try again, or email me at "}
              <a href={`mailto:${site.email}`} className="underline">
                {site.email}
              </a>
              .
            </p>
          ) : null}
        </div>
    </div>
  );
}
