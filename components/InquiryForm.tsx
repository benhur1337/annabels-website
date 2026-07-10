"use client";

import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";

type InquiryFormProps = {
  kind: "contact" | "tour";
};

export function InquiryForm({ kind }: InquiryFormProps) {
  const isTour = kind === "tour";
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name: formData.get("name"),
          email: formData.get("email"),
          telephone: formData.get("telephone"),
          childAge: formData.get("child-age"),
          preferredDate: formData.get("preferred-date"),
          preferredTime: formData.get("preferred-time"),
          enquiryType: formData.get("enquiry-type"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "We couldn't send your message.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We couldn't send your message. Please try again.",
      );
      setStatus("error");
    }
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <label className="form-honeypot" aria-hidden="true">
        <span>Website</span>
        <input
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </label>
      <div className="form-grid">
        <label>
          <span>Your name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>Telephone</span>
          <input name="telephone" type="tel" autoComplete="tel" />
        </label>
        {isTour ? (
          <>
            <label>
              <span>Child&apos;s age</span>
              <input name="child-age" type="text" required />
            </label>
            <label>
              <span>Preferred date</span>
              <input name="preferred-date" type="date" required />
            </label>
            <label>
              <span>Preferred time</span>
              <select name="preferred-time" defaultValue="" required>
                <option value="" disabled>
                  Select a time
                </option>
                <option>Morning</option>
                <option>Afternoon</option>
              </select>
            </label>
          </>
        ) : (
          <label>
            <span>How can we help?</span>
            <select name="enquiry-type" defaultValue="General enquiry">
              <option>General enquiry</option>
              <option>Admissions</option>
              <option>School tour</option>
              <option>Current families</option>
            </select>
          </label>
        )}
      </div>

      <label>
        <span>{isTour ? "Anything we should know?" : "Your message"}</span>
        <textarea name="message" rows={6} required={!isTour} />
      </label>

      <button
        className="btn btn-solid"
        type="submit"
        disabled={status === "submitting"}
      >
        {status === "submitting"
          ? "Sending…"
          : isTour
            ? "Request a tour"
            : "Send your message"}
        <ArrowUpRight aria-hidden="true" />
      </button>
      <p
        className={`form-note${status === "error" ? " form-note-error" : ""}${
          status === "success" ? " form-note-success" : ""
        }`}
        aria-live="polite"
      >
        {status === "success"
          ? isTour
            ? "Thank you. Your tour request has been sent to our team."
            : "Thank you. Your message has been sent to our team."
          : status === "error"
            ? errorMessage
            : "Your details will be sent securely to the Annabel's team."}
      </p>
    </form>
  );
}
