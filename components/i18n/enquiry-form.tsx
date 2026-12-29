"use client";
import Script from "next/script";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { initialEnquiry, fieldLimits, type EnquiryField } from "@/lib/enquiry";
import { validateLocalized } from "@/lib/i18n/validation";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/i18n/dictionary";
import { pagePath, validService } from "@/lib/i18n/routes";
import { methodFromQuery } from "@/lib/i18n/navigation";
import { attachmentAccept, MAX_ATTACHMENTS, MAX_ATTACHMENT_BYTES } from "@/lib/attachment-options";
import { useProjectSelection } from "../project-selection-provider";
import { getProject, MAX_SELECTED_PROJECTS, parseSelectedProjects } from "@/lib/projects";
import { getIndustry } from "@/lib/industries";
import { contactEmail } from "@/lib/contact-details";
import { trackConversion } from "../conversion-tracking";
import { EnquiryRequestError, sendEnquiry } from "@/lib/enquiry-request";


const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
export function MultilingualEnquiry({ locale, t, methods, options, briefType, scopeLabel, countries, projectNames, sectorNames, preview }: { preview?: string; options: string[]; briefType: string; scopeLabel: string; locale: Locale; t: Dictionary; methods: Record<string, string>; countries: { code: string; name: string }[]; projectNames: Record<string, string>; sectorNames: Record<string, string> }) {
  const [form, setForm] = useState({ ...initialEnquiry, projectType: t.unsure });
  const [errors, setErrors] = useState<Partial<Record<EnquiryField, string>>>({});
  const [error, setError] = useState("");
  const [files, setFiles] = useState<File[]>([]), [fileError, setFileError] = useState("");
  const [token, setToken] = useState(""), [scriptReady, setScriptReady] = useState(false), [verificationError, setVerificationError] = useState("");
  const [sending, setSending] = useState(false), [sent, setSent] = useState(false), [confirmationSent, setConfirmationSent] = useState(false);
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [submittedAt, setSubmittedAt] = useState("");
  const [hasComparison, setHasComparison] = useState(false);
  const [requestedProject, setRequestedProject] = useState("");
  const { selected, ready, setSelected, toggle } = useProjectSelection();
  const widget = useRef<HTMLDivElement>(null), widgetId = useRef<string>();
  const details = useRef<HTMLDetailsElement>(null), successHeading = useRef<HTMLHeadingElement>(null), busy = useRef(false), started = useRef(false);
  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams(window.location.search);
    const primaryId = methodFromQuery(params.get("method")), alternativeId = methodFromQuery(params.get("alternative"));
    const primary = primaryId ? methods[primaryId] : undefined, alternative = alternativeId ? methods[alternativeId] : undefined;
    const industry = params.get("industry") || "";
    const service = params.get("service");
    const project = validService(service)
      ? options[service === "giant-props" ? 0 : service === "scenic-fabrication" ? 1 : 2]
      : industry === "events-exhibitions" ? options[3] : industry === "museums-themed-attractions" ? options[4] : undefined;
    setForm(current => ({ ...current, projectType: project || primary || t.unsure, materialPreference: [primary, alternative].filter(Boolean).join(" / "), industry: getIndustry(industry) ? industry : "" }));
    setHasComparison(Boolean(primary || alternative));
    const shared = parseSelectedProjects(params.get("selected"));
    const requested = getProject(params.get("project") || "")?.id || "";
    setRequestedProject(requested);
    if (shared.length || requested) {
      setSelected(existing => [...(shared.length ? shared : existing), requested]);
    }
  }, [locale, methods, options, t.unsure, setSelected, ready]);
  useEffect(() => {
    if (!siteKey || !scriptReady || !widget.current || !window.turnstile || sent) return;
    try {
      widgetId.current = window.turnstile.render(widget.current, { sitekey: siteKey, theme: "light", language: locale, size: "compact", callback: value => { setToken(value); setVerificationError(""); }, "expired-callback": () => { setToken(""); setVerificationError(t.error_verification); }, "error-callback": () => { setToken(""); setVerificationError(t.error_verification); } } as Parameters<NonNullable<Window["turnstile"]>["render"]>[1]);
    } catch { setVerificationError(t.error_verification); }
    return () => { if (widgetId.current) window.turnstile?.remove(widgetId.current); widgetId.current = undefined; };
  }, [scriptReady, sent, locale, t.error_verification]);
  useEffect(() => { if (sent) successHeading.current?.focus(); }, [sent]);
  function toggleReference(id: string) {
    const next = selected.includes(id) ? selected.filter(item => item !== id) : parseSelectedProjects([...selected, id]);
    const url = new URL(window.location.href);
    if (next.length) url.searchParams.set("selected", next.join(","));
    else url.searchParams.delete("selected");
    if (requestedProject === id) {
      setRequestedProject("");
      url.searchParams.delete("project");
    }
    window.history.replaceState(null, "", url);
    toggle(id);
  }
  function update(key: EnquiryField, value: string) {
    setForm(current => ({ ...current, [key]: value })); setErrors(current => ({ ...current, [key]: undefined }));
    if (!started.current) { started.current = true; trackConversion("project_enquiry_start", { language: locale }); }
  }
  function removeSector() {
    const url = new URL(window.location.href);
    url.searchParams.delete("industry");
    window.history.replaceState(null, "", url);
    update("industry", "");
  }
  function label(key: EnquiryField) { return (t as unknown as Record<string, string>)[key] || key; }
  function field(key: EnquiryField, options: { type?: string; required?: boolean; optional?: boolean; placeholder?: string } = {}) {
    const attrs = { id: `enquiry-${key}`, name: key, value: form[key], maxLength: fieldLimits[key], required: options.required, "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `${key}-error` : undefined, className: `field mt-2 ${errors[key] ? "border-red-700" : ""}`, onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(key, event.target.value), placeholder: options.placeholder };
    return <div className="min-w-0"><label className="text-sm font-semibold" htmlFor={attrs.id}>{label(key)}{options.required ? " *" : ""}{options.optional ? ` (${t.optional})` : ""}</label>{key === "message" ? <textarea {...attrs} rows={4} /> : <input {...attrs} type={options.type || "text"} dir={["email", "phone", "referenceLink"].includes(key) ? "ltr" : undefined} autoComplete={key === "fullName" ? "name" : key === "email" ? "email" : key === "phone" ? "tel" : key === "company" ? "organization" : undefined} />}{errors[key] && <p id={`${key}-error`} className="mt-2 text-sm text-red-800">{errors[key]}</p>}</div>;
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy.current) return; setError("");
    // Keep a user's unsent files locally when toggling NDA. Never submit them with an NDA request.
    const brief = form.confidentiality ? { ...form, referenceLink: "" } : form;
    const attachments = form.confidentiality ? [] : files;
    const validation = validateLocalized(brief, t); setErrors(validation);
    if (Object.keys(validation).length) { trackConversion("project_enquiry_error", { language: locale, stage: "validation" }); setError(t.error_details); const first = Array.from(event.currentTarget.querySelectorAll("[name]")).map(el => el.getAttribute("name")!).find(name => name in validation) || Object.keys(validation)[0]; if (details.current?.querySelector(`#enquiry-${first}`)) details.current.open = true; document.getElementById(`enquiry-${first}`)?.focus(); return; }
    if (!form.confidentiality && fileError) return;
    if (preview) { setError(preview); return; }
    if (!siteKey || !token) { trackConversion("project_enquiry_error", { language: locale, stage: "verification" }); setVerificationError(siteKey ? t.verification_required : t.error_unavailable); widget.current?.focus(); return; }
    busy.current = true; setSending(true);
    try {
      const result = await sendEnquiry({ ...brief, language: locale, selectedProjects: selected, turnstileToken: token }, locale, 60_000, attachments);
      setFileNames(attachments.map(file => file.name));
      setSubmittedAt(new Date().toISOString());
      setForm(brief); setConfirmationSent(result.confirmationSent === true); setSent(true); setFiles([]); trackConversion("project_enquiry_success", { language: locale });
    } catch (cause) {
      if (cause instanceof EnquiryRequestError && cause.fields) setErrors(cause.fields);
      setError(cause instanceof EnquiryRequestError ? cause.reason !== "response" ? t.error_timeout : cause.message || t.error_send : t.error_send);
      trackConversion("project_enquiry_error", { language: locale, stage: cause instanceof EnquiryRequestError ? cause.reason : "file_read", status: cause instanceof EnquiryRequestError ? cause.status || 0 : 0 });
      setToken(""); if (widgetId.current) window.turnstile?.reset(widgetId.current);
    }
    finally { busy.current = false; setSending(false); }
  }
  function downloadEnquiry() {
    // This is a local, user-initiated copy. Keep the message out of URLs and analytics.
    const summary = [
      "ARDIÇ Design & Fabrication", contactEmail, t.success_title,
      t.sent_at + " · " + new Date(submittedAt).toLocaleString(locale) + " (" + submittedAt + ")",
      t.fullName + " · " + form.fullName, t.email + " · " + form.email,
      t.country + " · " + (countries.find(country => country.code === form.country)?.name || form.country),
      t.projectType + " · " + form.projectType,
      ...(["company", "phone", "projectLocation", "targetDeliveryDate", "quantity", "approximateDimensions",
        "intendedUse", "budgetRange", "materialPreference", "targetFinish", "installationSupport",
        "confidentiality", "referenceLink"] as const).filter(key => form[key]).map(key => label(key) + " · " + form[key]),
      ...(form.industry ? [sectorNames[form.industry] || form.industry] : []),
      ...(selected.length ? [t.nav_selection + " · " + selected.map(id => projectNames[id]).join(", ")] : []),
      ...fileNames.map(name => "• " + name),
      "", t.message, form.message
    ];
    const file = new Blob(["\uFEFF", summary.join("\r\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ARDIC-" + submittedAt.slice(0, 10) + ".txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  if (sent) return <section className="border border-ink/15 bg-white p-6 md:p-9"><h2 ref={successHeading} tabIndex={-1} className="font-display text-3xl">{t.success_title}</h2><p className="mt-4 leading-7">{t.success_body}</p><p className="mt-4 text-sm leading-6">{confirmationSent ? t.confirmation_sent : t.confirmation_failed}</p>
    <div className="mt-6 border-y border-ink/15 py-4">
      <p className="font-semibold">{form.projectType}</p>
      <p className="mt-2 text-sm">{t.sent_at} · <time dateTime={submittedAt}>{new Date(submittedAt).toLocaleString(locale)}</time></p>
      <button type="button" onClick={downloadEnquiry} className="button-secondary mt-5">{t.download_enquiry}</button>
    </div>
    <a className="mt-4 inline-block break-all underline" href={`mailto:${contactEmail}`}>{contactEmail}</a>
  </section>;
  return <form id="brief" onSubmit={submit} noValidate className="min-w-0 border border-ink/15 bg-white p-5 md:p-8">
    {!preview && siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setScriptReady(true)} onError={() => setVerificationError(t.error_verification)} />}
    <h2 className="font-display text-2xl md:text-3xl">{t.form_title}</h2><p className="mt-3 text-sm leading-7 text-ink/65">{t.form_intro}</p>
    <fieldset disabled={sending} className="mt-6 min-w-0 space-y-5"><legend className="sr-only">{t.form_title}</legend>
      <div className="hidden" aria-hidden="true"><label htmlFor="company-website">Website</label><input id="company-website" name="companyWebsite" tabIndex={-1} autoComplete="off" value={form.companyWebsite} onChange={e => update("companyWebsite", e.target.value)} /></div>
      {form.industry && sectorNames[form.industry] && <div className="flex items-center justify-between gap-3 bg-porcelain px-4 py-2 text-sm">
        <span>{sectorNames[form.industry]}</span>
        <button type="button" className="min-h-11 shrink-0 underline" onClick={removeSector}>{t.remove}</button>
      </div>}
      {field("message", { required: true, placeholder: t.message_hint })}
      <div className="grid gap-5 sm:grid-cols-2">{field("fullName", { required: true })}{field("email", { type: "email", required: true })}</div>
      <div className="grid items-end gap-5 sm:grid-cols-2">
        {field("phone", { type: "tel", optional: true })}
        <div className="min-w-0"><label htmlFor="enquiry-country" className="text-sm font-semibold">{t.country} *</label><select id="enquiry-country" name="country" required value={form.country} onChange={e => update("country", e.target.value)} className="field mt-2" aria-invalid={!!errors.country} aria-describedby={errors.country ? "country-error" : undefined}><option value="">{t.country_choose}</option>{countries.map(c => <option value={c.code} key={c.code}>{c.name}</option>)}</select>{errors.country && <p className="mt-2 text-sm text-red-800" id="country-error">{errors.country}</p>}</div>
      </div>
      <label className="block text-sm font-semibold">{briefType}<select name="projectType" id="enquiry-projectType" className="field mt-2" value={form.projectType} onChange={e => update("projectType", e.target.value)}><option>{t.unsure}</option><optgroup label={t.nav_industries}>{options.map(option => <option key={option}>{option}</option>)}</optgroup><optgroup label={t.projectType}>{Object.entries(methods).map(([id, name]) => <option key={id}>{name}</option>)}</optgroup><option>{t.other}</option></select></label>
      <div className="grid gap-5 sm:grid-cols-2">
        {field("company", { optional: true })}
        {field("quantity", { optional: true })}
        {field("approximateDimensions", { placeholder: t.dimensions_hint, optional: true })}
        {field("targetDeliveryDate", { type: "date", optional: true })}
      </div>
      {field("projectLocation", { optional: true })}
      {hasComparison && field("materialPreference")}
      {selected.length > 0 && <div><p className="text-sm font-semibold">{t.nav_selection}</p><ul className="mt-2 space-y-2">{selected.map(id => <li key={id} className="flex min-w-0 items-center justify-between gap-3 bg-porcelain p-3 text-sm"><span>{projectNames[id]}</span><button type="button" onClick={() => toggleReference(id)} className="min-h-11 shrink-0 px-2 underline">{t.remove}</button></li>)}</ul></div>}
      {requestedProject && !selected.includes(requestedProject) && (
        <div className="border-s-2 border-bronze ps-4">
          <p role="status" className="text-sm leading-6">
            {selected.length >= MAX_SELECTED_PROJECTS ? t.selection_full.replace("{project}", projectNames[requestedProject]) : projectNames[requestedProject]}
          </p>
          <button type="button" className="mt-2 min-h-11 underline disabled:opacity-50" disabled={selected.length >= MAX_SELECTED_PROJECTS} onClick={() => toggleReference(requestedProject)}>{t.select_project}</button>
        </div>
      )}
      <div className="border-t border-ink/15 pt-5"><label className="block text-sm font-semibold">{t.confidentiality}<select className="field mt-2" name="confidentiality" value={form.confidentiality} onChange={e => update("confidentiality", e.target.value)}><option value="">{t.nda_standard}</option><option>{t.nda_required}</option></select></label><p className="text-xs leading-6 text-ink/65">{t.nda_note}</p></div>
      <div hidden={!!form.confidentiality}>
      {field("referenceLink", { type: "url", placeholder: "https://…", optional: true })}
      </div>
      <div hidden={!!form.confidentiality} className="focus-within:outline focus-within:outline-2 focus-within:outline-bronze"><label className="button-secondary cursor-pointer" htmlFor="enquiry-files">{t.files}</label><input id="enquiry-files" type="file" multiple accept={attachmentAccept} aria-label={t.files} aria-describedby={fileError ? "file-help file-error" : "file-help"} className="sr-only" onChange={e => { const next = [...files, ...Array.from(e.target.files || [])]; e.target.value = ""; if (next.length > MAX_ATTACHMENTS || next.reduce((sum, file) => sum + file.size, 0) > MAX_ATTACHMENT_BYTES || next.some(file => !file.size || !/\.(pdf|jpe?g|png|webp)$/i.test(file.name) || file.name.length > 180)) { setFileError(t.error_files); return; } setFiles(next); setFileError(""); }} /><p id="file-help" className="mt-2 text-xs leading-6 text-ink/65">{t.files_help}</p>{files.length > 0 && <p role="status" className="mt-3 text-xs text-ink/70">{t.files_usage.replace("{count}", String(files.length)).replace("{size}", new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(files.reduce((sum, file) => sum + file.size, 0) / 1_000_000))}</p>}{files.length > 0 && <ul className="mt-3 space-y-2">{files.map((file, index) => <li key={`${file.name}-${index}`} className="flex min-w-0 items-center justify-between gap-3 bg-porcelain p-3 text-sm"><bdi className="break-all">{file.name}</bdi><button type="button" className="min-h-11 shrink-0 px-2 underline" aria-label={`${t.remove} ${file.name}`} onClick={() => { setFiles(current => current.filter((_, i) => i !== index)); setFileError(""); }}>{t.remove}</button></li>)}</ul>}{fileError && <p id="file-error" role="alert" className="mt-2 text-sm text-red-800">{fileError} <button type="button" className="underline" onClick={() => setFileError("")}>{t.continue_files}</button></p>}</div>
      <details ref={details} className="border-y border-ink/15 py-4"><summary className="cursor-pointer py-2 text-sm font-semibold">{scopeLabel} ({t.optional})</summary><div className="mt-5 space-y-5">
      {field("intendedUse", { placeholder: t.intended_use_hint })}{field("budgetRange", { placeholder: t.budget_hint })}{!hasComparison && field("materialPreference")}{field("targetFinish")}<label className="block text-sm font-semibold">{t.installationSupport}<select className="field mt-2" value={form.installationSupport} onChange={e => update("installationSupport", e.target.value)}><option value="">{t.scope_discuss}</option>{[t.scope_all, t.scope_make, t.scope_ship].map(value => <option key={value}>{value}</option>)}</select></label></div></details>
      {preview ? <p role="status" className="bg-porcelain p-4 text-sm leading-6">{preview}</p> : <div ref={widget} role="group" tabIndex={-1} aria-label={t.verification_required} className="min-h-[140px] max-w-full" dir="ltr" />}
      {!preview && !siteKey && <p role="status" className="text-sm leading-7 text-red-800">{t.error_unavailable}</p>}
      {verificationError && <p role="alert" className="text-sm leading-7 text-red-800">{verificationError} <button type="button" className="min-h-11 px-2 underline" onClick={() => { if (widgetId.current) window.turnstile?.reset(widgetId.current); setToken(""); }}>{t.retry}</button></p>}
      <p className="text-xs leading-6 text-ink/65">{t.privacy_short} <Link className="underline" href={pagePath(locale, { kind: "privacy" })}>{t.nav_privacy}</Link></p>
      {error && <p role="alert" className="border-s-2 border-red-700 ps-3 text-sm leading-7 text-red-800">{error}</p>}
      <button type="submit" disabled={sending || (!preview && !siteKey) || !ready} className="button-primary w-full sm:w-auto">{sending ? t.sending : t.submit}</button>
    </fieldset>
    <div className="mt-5 border-t border-ink/15 pt-4 text-sm leading-7">
      {!preview && (error || verificationError || !siteKey) && <p className="mb-3">{t.enquiry_fallback}</p>}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <a dir="ltr" href={`mailto:${contactEmail}`} className="min-h-11 break-all py-2 underline">{contactEmail}</a>
        <a className="min-h-11 py-2 underline" href={`https://wa.me/905436268969?text=${encodeURIComponent(t.whatsapp_message)}`}>WhatsApp ↗</a>
        <a className="min-h-11 py-2 underline" href="tel:+905436268969">{t.call_us}</a>
      </div>
    </div>
  </form>;
}
