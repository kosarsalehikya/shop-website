
"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = encodeURIComponent("Website contact");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:hello@armania.com?subject=${subject}&body=${body}`;
  }

  const inputClass =
    "w-full border-b border-[#1B1C19]/20 bg-transparent py-3 text-sm outline-none placeholder:text-[#666A5F]/60 focus:border-[#70533D]";

  return (
    <section className="bg-[#E7E5DE] px-5 py-20 text-[#1B1C19] md:px-10 md:py-24">
      <div className="mx-auto max-w-300">

        <div className="mb-12">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#70533D]">
            Get in touch
          </p>

          <h2 className="text-5xl font-medium uppercase tracking-[-0.06em] md:text-7xl">
            Let's talk<span className="text-[#70533D]">.</span>
          </h2>
        </div>

        <div className="grid gap-12 border-t border-[#1B1C19]/20 pt-8 md:grid-cols-[1fr_220px] md:gap-20">

          <form onSubmit={handleSubmit} className="flex flex-col gap-7">
            <div className="grid gap-7 sm:grid-cols-2">
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                aria-label="Your name"
                className={inputClass}
              />

              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email"
                aria-label="Your email"
                className={inputClass}
              />
            </div>

            <textarea
              required
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={3}
              placeholder="Your message..."
              aria-label="Your message"
              className={`${inputClass} resize-none`}
            />

            <button
              type="submit"
              className="flex w-fit items-center gap-8 border-b border-[#70533D] pb-2 text-sm transition-colors hover:text-[#70533D]"
            >
              Send message <span>↗</span>
            </button>
          </form>

          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.15em] text-[#666A5F]">
              Email
            </p>

            <a
              href="mailto:hello@armania.com"
              className="text-sm transition-colors hover:text-[#70533D]"
            >
              hello@armania.com ↗
            </a>

            <p className="mt-5 max-w-[25ch] text-sm leading-6 text-[#666A5F]">
              Have a question? We'd love to hear from you.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
