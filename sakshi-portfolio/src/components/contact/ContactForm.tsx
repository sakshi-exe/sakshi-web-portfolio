"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button";

type ContactFormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

const initialState: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({
    type: null,
    message: "",
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    const formPayload = new FormData();
    formPayload.set("name", formData.name.trim());
    formPayload.set("email", formData.email.trim());
    formPayload.set("subject", formData.subject.trim());
    formPayload.set("message", formData.message.trim());
    formPayload.set("website", formData.website.trim());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formPayload,
      });

      const result = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to send message right now.");
      }

      setStatus({ type: "success", message: "Thanks for reaching out. Your message has been sent." });
      setFormData(initialState);
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Unable to send message right now.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form grid gap-4 rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-sm">
      <div className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Leave this blank
          <input name="website" value={formData.website} onChange={handleChange} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-[#4b5563]">
          Name
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-3xl border border-[#e5e7eb] bg-[#f8f5f2] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#a78bfa]"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-[#4b5563]">
          Email
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-3xl border border-[#e5e7eb] bg-[#f8f5f2] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#a78bfa]"
            required
          />
        </label>
      </div>
      <label className="space-y-2 text-sm text-[#4b5563]">
        Subject
        <input
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full rounded-3xl border border-[#e5e7eb] bg-[#f8f5f2] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#a78bfa]"
        />
      </label>
      <label className="space-y-2 text-sm text-[#4b5563]">
        Message
        <textarea
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className="w-full rounded-3xl border border-[#e5e7eb] bg-[#f8f5f2] px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#a78bfa]"
          required
        />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
      </div>
      {status.type ? (
        <p className={`text-sm ${status.type === "success" ? "text-emerald-600" : "text-rose-600"}`}>
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
