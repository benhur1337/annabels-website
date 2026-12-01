"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MAX_RESUME_BYTES, RESUME_ACCEPT, resumeExtension } from "@/lib/careers";

const errorCodes = ["invalid", "required", "fileRequired", "fileSize", "fileType", "unavailable", "send"] as const;
type ErrorCode = typeof errorCodes[number];

export function CareerForm() {
  const t = useTranslations("CareersPage.form");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<ErrorCode>("send");
  const [confirmationSent, setConfirmationSent] = useState(false);
  const busy = useRef(false);
  const success = useRef<HTMLDivElement>(null);

  useEffect(() => { if (status === "success") success.current?.focus(); }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const resume = data.get("resume");
    const fileError = !(resume instanceof File) || !resume.size ? "fileRequired"
      : resume.size > MAX_RESUME_BYTES ? "fileSize"
      : !resumeExtension(resume.name) ? "fileType" : null;
    if (fileError) { setError(fileError); setStatus("error"); return; }
    busy.current = true;
    setStatus("submitting");
    try {
      const response = await fetch("/api/careers", { method: "POST", body: data });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        setError(errorCodes.includes(result.error) ? result.error : "send");
        setStatus("error");
        return;
      }
      form.reset();
      setConfirmationSent(result.confirmationSent === true);
      setStatus("success");
    } catch { setError("send"); setStatus("error"); }
    finally { busy.current = false; }
  }

  if (status === "success") return (
    <div className="career-success" role="status" tabIndex={-1} ref={success}>
      <CheckCircle2 aria-hidden="true" />
      <h3>{t("successTitle")}</h3>
      <p>{t(confirmationSent ? "success" : "successNoEmail")}</p>
    </div>
  );

  return (
    <form className="inquiry-form career-form" onSubmit={handleSubmit} aria-busy={status === "submitting"}>
      <label className="form-honeypot" aria-hidden="true">
        <span>Website</span><input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form-grid">
        <label><span>{t("name")}</span><input name="name" autoComplete="name" maxLength={120} required /></label>
        <label><span>{t("email")}</span><input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label><span>{t("telephone")}</span><input name="telephone" type="tel" autoComplete="tel" maxLength={50} /></label>
        <label><span>{t("position")}</span><input name="position" maxLength={120} required /></label>
      </div>
      <label><span>{t("message")}</span><textarea name="message" rows={5} maxLength={5000} /></label>
      <label className="resume-field">
        <span>{t("resume")}</span>
        <input name="resume" type="file" accept={RESUME_ACCEPT} aria-describedby="resume-help" required />
        <small id="resume-help">{t("resumeHelp")}</small>
      </label>
      <label className="career-consent">
        <input name="consent" type="checkbox" value="yes" required />
        <span>{t("consent")}</span>
      </label>
      {status === "error" && <p className="form-note form-note-error" role="alert">{t(`errors.${error}`)}</p>}
      <button className="btn btn-solid" type="submit" disabled={status === "submitting"}>
        {t(status === "submitting" ? "submitting" : "submit")}<ArrowUpRight aria-hidden="true" />
      </button>
      <p className="form-note">{t("note")}</p>
    </form>
  );
}
