"use client";

import { ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AGE_GROUPS, DISTANCES, MAX_RECEIPT_BYTES, MAX_RUNNERS, RECEIPT_ACCEPT, TSHIRT_SIZES, runnerFee, type AgeGroup } from "@/lib/fun-run";

const paymentQr = "/images/fun-run-promptpay.png";

function RunnerFields({ index, ageGroup, changeAgeGroup, remove }: {
  index: number; ageGroup: AgeGroup | ""; changeAgeGroup: (ageGroup: AgeGroup | "") => void; remove?: () => void;
}) {
  const t = useTranslations("FunRun");
  return (
    <fieldset className="run-runner">
      <legend>{t("runner", { n: index + 1 })}</legend>
      <label><span>{t("name")}</span><input name="runnerName" maxLength={120} required /></label>
      <label><span>{t("ageGroup")}</span>
        <select name="ageGroup" required value={ageGroup} onChange={e => changeAgeGroup(e.target.value as AgeGroup | "")}>
          <option value="" disabled>{t("selectAgeGroup")}</option>
          {AGE_GROUPS.map(group => <option key={group} value={group}>{t(`ageGroups.${group}`)}</option>)}
        </select>
      </label>
      <label><span>{t("distance")}</span>
        <select name="distance" required defaultValue="">
          <option value="" disabled>{t("selectDistance")}</option>
          {DISTANCES.map(distance => <option key={distance} value={distance}>{t(`distances.${distance}`)}</option>)}
        </select>
      </label>
      <label><span>{t("tshirtSize")}</span>
        <select name="tshirtSize" required defaultValue="">
          <option value="" disabled>{t("selectTshirtSize")}</option>
          {TSHIRT_SIZES.map(size => <option key={size} value={size}>{size.startsWith("K") ? t("kidsSize", { age: size.slice(1) }) : size}</option>)}
        </select>
      </label>
      {remove && <button type="button" className="run-remove" aria-label={t("removeRunner", { n: index + 1 })} onClick={remove}>{t("remove")}</button>}
    </fieldset>
  );
}

export function FunRunForm() {
  const t = useTranslations("FunRun");
  const [entries, setEntries] = useState<{ key: number; ageGroup: AgeGroup | "" }[]>([{ key: 0, ageGroup: "" }]);
  const fee = entries.reduce((total, { ageGroup }) => total + (ageGroup ? runnerFee(ageGroup) : 0), 0);
  const paid = fee > 0;
  const allAgeGroupsSelected = entries.every(entry => entry.ageGroup !== "");
  const nextKey = useRef(1);
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ reference: string; confirmationSent: boolean }>();
  const success = useRef<HTMLDivElement>(null);
  useEffect(() => { if (result) success.current?.focus(); }, [result]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const data = new FormData(event.currentTarget);
    const file = data.get("receipt");
    if (paid && (!(file instanceof File) || !file.size || file.size > MAX_RECEIPT_BYTES)) {
      setError(t("receiptError"));
      return;
    }
    busy.current = true;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/fun-run", { method: "POST", body: data });
      const body = await response.json().catch(() => ({}));
      if (response.ok && body.ok && body.reference) setResult(body);
      else if (response.status === 413 || body.error === "receipt") setError(t("receiptError"));
      else setError(t(body.error === "invalid" ? "invalid" : "retry"));
    } catch {
      setError(t("retry"));
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  if (result) return (
    <div className="career-success" ref={success} tabIndex={-1} role="status">
      <CheckCircle2 aria-hidden="true" /><h3>{t("success")}</h3>
      <p>{t(paid ? "review" : "freeSuccess")}</p><p>{t("reference")} <strong>{result.reference}</strong></p>
      <p>{t(result.confirmationSent ? "emailed" : "saveReference")}</p>
    </div>
  );
  return (
    <form className="inquiry-form career-form" method="post" action="/api/fun-run" encType="multipart/form-data" onSubmit={submit} aria-busy={pending}>
      <fieldset className="run-fields" disabled={pending}>
        <label className="form-honeypot" aria-hidden="true">
          <span>Website</span><input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <label><span>{t("email")}</span><input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        {entries.map(({ key, ageGroup }, index) => (
          <RunnerFields key={key} index={index} ageGroup={ageGroup}
            changeAgeGroup={ageGroup => setEntries(items => items.map(item => item.key === key ? { key, ageGroup } : item))}
            remove={index === 0 ? undefined : () => setEntries(items => items.filter(item => item.key !== key))} />
        ))}
        {entries.length < MAX_RUNNERS && (
          <button className="btn btn-outline" type="button" onClick={() => {
            const key = nextKey.current++;
            setEntries(items => [...items, { key, ageGroup: "" }]);
          }}><Plus aria-hidden="true" />{t("add")}</button>
        )}
        <div aria-live="polite">{(paid || allAgeGroupsSelected) && <p className="run-fee">{t("total", { amount: fee })}</p>}</div>
        {paid ? <>
          <p>{t("scanToPay")}</p>
          <a className="run-payment-qr" href={paymentQr} target="_blank" rel="noopener">
            <Image src={paymentQr} alt={t("openPaymentQr")} width={1131} height={1777} unoptimized />
          </a>
          <label className="resume-field"><span>{t("receipt")}</span>
            <input type="file" name="receipt" required accept={RECEIPT_ACCEPT} aria-describedby="receipt-help" />
            <small id="receipt-help">{t("receiptHelp")}</small>
          </label>
        </> : allAgeGroupsSelected && <p className="form-note">{t("freeSuccess")}</p>}
        <label className="career-consent">
          <input type="checkbox" name="consent" value="yes" required /><span>{t("consent")}</span>
        </label>
        {error && <p role="alert" className="form-note form-note-error">{error}</p>}
        <button type="submit" className="btn btn-solid">{t(pending ? "sending" : "submit")}<ArrowUpRight aria-hidden="true" /></button>
      </fieldset>
    </form>
  );
}
