"use client";

import { useRef } from "react";
import { ContactForm } from "@/components/contact/ContactForm";

/** "Contact me" button that opens the message form in a native dialog. */
export function ContactDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          ref.current?.showModal();
          ref.current?.querySelector<HTMLInputElement>("#contact-name")?.focus();
        }}
        className="btn-gold px-9 py-5 text-xl"
      >
        Contact me
      </button>
      <dialog
        ref={ref}
        aria-labelledby="contact-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) ref.current?.close();
        }}
        className="contact-dialog m-auto w-[min(40rem,calc(100vw-2rem))] rounded-2xl border border-rule bg-ink-raised text-ivory"
      >
        <div className="p-6 sm:p-9">
          <div className="mb-7 flex items-start justify-between gap-6">
            <h2 id="contact-dialog-title" className="display text-4xl leading-tight">
              Send me a message
            </h2>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="-mr-2 min-h-11 cursor-pointer px-2 text-secondary hover:text-ivory"
            >
              Close
            </button>
          </div>
          <ContactForm />
        </div>
      </dialog>
    </>
  );
}
