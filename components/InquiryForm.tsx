"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";

type InquiryFormProps = {
  kind: "contact" | "tour";
};

export function InquiryForm({ kind }: InquiryFormProps) {
  const t = useTranslations("InquiryForm");
  const isTour = kind === "tour";
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");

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

      if (!response.ok) {
        throw new Error("Request failed");
      }

      form.reset();
      setStatus("success");
    } catch {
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
          <span>{t("yourName")}</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>{t("emailAddress")}</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>{t("telephone")}</span>
          <input name="telephone" type="tel" autoComplete="tel" />
        </label>
        {isTour ? (
          <>
            <label>
              <span>{t("childAge")}</span>
              <input name="child-age" type="text" required />
            </label>
            <label>
              <span>{t("preferredDate")}</span>
              <input name="preferred-date" type="date" required />
            </label>
            <label>
              <span>{t("preferredTime")}</span>
              <select name="preferred-time" defaultValue="" required>
                <option value="" disabled>
                  {t("selectATime")}
                </option>
                <option value="Morning">{t("timeMorning")}</option>
                <option value="Afternoon">{t("timeAfternoon")}</option>
              </select>
            </label>
          </>
        ) : (
          <label>
            <span>{t("howCanWeHelp")}</span>
            <select name="enquiry-type" defaultValue="General enquiry">
              <option value="General enquiry">{t("enquiryGeneral")}</option>
              <option value="Admissions">{t("enquiryAdmissions")}</option>
              <option value="School tour">{t("enquirySchoolTour")}</option>
              <option value="Current families">
                {t("enquiryCurrentFamilies")}
              </option>
            </select>
          </label>
        )}
      </div>

      <label>
        <span>{isTour ? t("anythingWeShouldKnow") : t("yourMessage")}</span>
        <textarea name="message" rows={6} required={!isTour} />
      </label>

      <button
        className="btn btn-solid"
        type="submit"
        disabled={status === "submitting"}
      >
        {status === "submitting"
          ? t("submitting")
          : isTour
            ? t("submitTour")
            : t("submitContact")}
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
            ? t("successTour")
            : t("successContact")
          : status === "error"
            ? t("error")
            : t("note")}
      </p>
    </form>
  );
}
