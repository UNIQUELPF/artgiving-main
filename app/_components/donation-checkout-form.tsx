'use client';

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

import { getDonationProjectBySlug } from "../lib/donations";
import { listArtworks } from "../lib/artworks";
import { useLocale } from "../i18n/locale-context";
import { useTranslations } from "../i18n/use-translations";

type DonationCheckoutFormProps = {
  projectSlug?: string;
};

type InvoicePreference = "none" | "electronic" | "paper";

type FormState =
  | { status: "idle" }
  | { status: "submitted"; payload: SubmissionPayload };

type SubmissionPayload = {
  name: string;
  anonymous: boolean;
  phone?: string;
  email: string;
  invoice: InvoicePreference;
  projectName?: string;
  artworkGift?: string;
};

export function DonationCheckoutForm({ projectSlug }: DonationCheckoutFormProps) {
  const locale = useLocale();
  const copy = useTranslations((messages) => messages.donations.form);

  const project = useMemo(() => {
    if (!projectSlug) {
      return undefined;
    }
    return getDonationProjectBySlug(projectSlug, locale);
  }, [projectSlug, locale]);

  const [anonymous, setAnonymous] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [invoice, setInvoice] = useState<InvoicePreference>("none");
  const [artworkGift, setArtworkGift] = useState<string>("");
  const [giftSearch, setGiftSearch] = useState("");
  const [showGiftDropdown, setShowGiftDropdown] = useState(false);
  const [formState, setFormState] = useState<FormState>({ status: "idle" });

  const giftOptions = useMemo(
    () =>
      listArtworks(locale)
        .filter((artwork) => artwork.status !== "reserved")
        .map((artwork) => ({
          label: `${artwork.title} · ${artwork.artist}`,
          value: artwork.slug,
        })),
    [locale],
  );

  const filteredGiftOptions = useMemo(() => {
    const keyword = giftSearch.trim().toLowerCase();
    if (!keyword) {
      return giftOptions;
    }
    return giftOptions.filter((option) => option.label.toLowerCase().includes(keyword));
  }, [giftOptions, giftSearch]);

  const selectedGiftLabel = useMemo(() => {
    const matched = giftOptions.find((option) => option.value === artworkGift);
    return matched?.label ?? "";
  }, [artworkGift, giftOptions]);

  useEffect(() => {
    if (!artworkGift) {
      setGiftSearch("");
    }
  }, [artworkGift]);

  const invoiceLabels: Record<InvoicePreference, string> = {
    none: copy.invoice.options.none,
    electronic: copy.invoice.options.electronic,
    paper: copy.invoice.options.paper,
  };
  const invoiceOrder: InvoicePreference[] = ["none", "electronic", "paper"];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      window.alert(copy.alerts.emailRequired);
      return;
    }

    const displayName = anonymous
      ? copy.summary.anonymousName
      : name.trim() || copy.summary.anonymousName;

    const payload: SubmissionPayload = {
      name: displayName,
      anonymous,
      phone: phone.trim() || undefined,
      email: trimmedEmail,
      invoice,
      projectName: project?.name,
      artworkGift: selectedGiftLabel || undefined,
    };

    setFormState({ status: "submitted", payload });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,0.5fr)]">
      <section className="space-y-6 rounded-3xl border border-foreground/10 bg-background/80 p-8 shadow-[0_35px_90px_-60px_rgba(23,23,23,0.7)] backdrop-blur">
        <h2 className="text-xl font-semibold text-foreground">{copy.donationInfoHeading}</h2>
        {project ? (
          <div className="space-y-2 rounded-2xl border border-foreground/10 bg-background/70 p-4 text-sm text-foreground/70">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/60">
              {copy.projectLabel}
            </p>
            <p className="text-base text-foreground">{project.name}</p>
            <p>{project.summary}</p>
          </div>
        ) : (
          <p className="text-sm text-foreground/60">{copy.genericNote}</p>
        )}

        <div className="space-y-3 rounded-2xl border border-foreground/10 bg-background/70 p-4 text-sm text-foreground/70">
          <p className="font-semibold text-foreground">{copy.payment.heading}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/60">
                {copy.payment.payeeLabel}
              </p>
              <p className="mt-1 text-foreground">{copy.payment.payeeValue}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/60">
                {copy.payment.accountLabel}
              </p>
              <p className="mt-1 text-foreground">{copy.payment.accountValue}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/60">
                {copy.payment.bankLabel}
              </p>
              <p className="mt-1 text-foreground">{copy.payment.bankValue}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/60">
                {copy.payment.methodsLabel}
              </p>
              <p className="mt-1 text-foreground">{copy.payment.methodsDescription}</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-foreground/10 bg-background/90 p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/60">
            {copy.payment.qrHeading}
          </p>
          <div className="mt-3 flex justify-center">
            <Image
              src="/donations/payment-qr.png"
              alt={copy.payment.qrImageAlt}
              width={200}
              height={200}
              className="rounded-2xl border border-foreground/10 bg-background"
            />
          </div>
          <p className="mt-3 text-xs text-foreground/60">{copy.payment.qrInstructions}</p>
        </div>
      </section>

      <section className="space-y-6 rounded-3xl border border-foreground/10 bg-background/80 p-8 shadow-[0_35px_90px_-60px_rgba(23,23,23,0.7)] backdrop-blur">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground" htmlFor="donor-name">
              {copy.fields.nameLabel}
              <span className="ml-2 text-xs text-foreground/60">{copy.fields.nameHint}</span>
            </label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                id="donor-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={anonymous}
                placeholder={copy.fields.namePlaceholder}
                className="flex-1 rounded-full border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground transition focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30 disabled:cursor-not-allowed disabled:bg-foreground/5"
              />
              <label className="inline-flex items-center gap-2 text-xs text-foreground/60">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(event) => setAnonymous(event.target.checked)}
                  className="h-4 w-4 rounded border-foreground/30 text-foreground focus:ring-foreground/30"
                />
                {copy.fields.anonymousToggle}
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground" htmlFor="donor-phone">
              {copy.fields.phoneLabel}
              <span className="ml-2 text-xs text-foreground/60">{copy.fields.phoneHint}</span>
            </label>
            <input
              id="donor-phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder={copy.fields.phonePlaceholder}
              className="w-full rounded-full border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground transition focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold text-foreground" htmlFor="donation-gift">
              {copy.fields.giftLabel}
              <span className="ml-2 text-xs text-foreground/60">{copy.fields.giftHint}</span>
            </label>
            <div className="space-y-2">
              <input
                id="donation-gift"
                type="text"
                value={giftSearch}
                onChange={(event) => {
                  setGiftSearch(event.target.value);
                  setShowGiftDropdown(true);
                }}
                onFocus={() => setShowGiftDropdown(true)}
                onBlur={() => setTimeout(() => setShowGiftDropdown(false), 120)}
                placeholder={copy.fields.giftPlaceholder}
                className="w-full rounded-full border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground transition focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30"
              />
              {showGiftDropdown && (
                <div className="max-h-48 overflow-y-auto rounded-2xl border border-foreground/10 bg-background/95 shadow-lg">
                  <button
                    type="button"
                    onMouseDown={() => {
                      setArtworkGift("");
                      setGiftSearch("");
                      setShowGiftDropdown(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 px-4 py-3 text-sm transition ${
                      artworkGift === ""
                        ? "bg-foreground text-background"
                        : "text-foreground/70 hover:bg-foreground/10"
                    }`}
                  >
                    {copy.fields.giftNone}
                    {artworkGift === "" ? <span aria-hidden>✓</span> : null}
                  </button>
                  {filteredGiftOptions.length === 0 ? (
                    <p className="px-4 py-3 text-xs text-foreground/50">
                      {copy.fields.giftEmpty}
                    </p>
                  ) : (
                    filteredGiftOptions.map((option) => {
                      const active = artworkGift === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onMouseDown={() => {
                            setArtworkGift(option.value);
                            setGiftSearch("");
                            setShowGiftDropdown(false);
                          }}
                          className={`flex w-full items-center justify-between gap-2 px-4 py-3 text-sm transition ${
                            active
                              ? "bg-foreground text-background"
                              : "text-foreground/70 hover:bg-foreground/10"
                          }`}
                        >
                          {option.label}
                          {active ? <span aria-hidden>✓</span> : null}
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>
            {artworkGift && (
              <div className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/80 px-3 py-1 text-xs text-foreground/70">
                <span>{selectedGiftLabel}</span>
                <button
                  type="button"
                  onClick={() => {
                    setArtworkGift("");
                    setGiftSearch("");
                  }}
                  className="text-foreground/40 transition hover:text-foreground"
                  aria-label={copy.fields.giftClearAria}
                >
                  ✕
                </button>
              </div>
            )}
            <p className="text-xs text-foreground/50">{copy.fields.giftHelper}</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground" htmlFor="donor-email">
              {copy.fields.emailLabel}
              <span className="ml-2 text-xs text-foreground/60">{copy.fields.emailHint}</span>
            </label>
            <input
              id="donor-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder={copy.fields.emailPlaceholder}
              className="w-full rounded-full border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground transition focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground" htmlFor="donation-message">
              {copy.fields.messageLabel}
            </label>
            <textarea
              id="donation-message"
              name="message"
              placeholder={copy.fields.messagePlaceholder}
              rows={4}
              className="w-full resize-none rounded-xl border border-foreground/15 bg-background px-4 py-3 text-sm transition focus:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30"
            />
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-foreground">{copy.invoice.question}</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {invoiceOrder.map((value) => (
                <InvoiceOption
                  key={value}
                  label={invoiceLabels[value]}
                  value={value}
                  current={invoice}
                  onSelect={setInvoice}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:bg-foreground/90"
          >
            {copy.submitLabel}
          </button>
        </form>

        {formState.status === "submitted" ? (
          <div className="space-y-2 rounded-2xl border border-foreground/10 bg-background/70 p-4 text-sm text-foreground/70">
            <p className="font-semibold text-foreground">{copy.summary.heading}</p>
            <ul className="space-y-1">
              <li>
                {copy.summary.donorLabel}
                {formState.payload.name}
              </li>
              {formState.payload.phone ? (
                <li>
                  {copy.summary.phoneLabel}
                  {formState.payload.phone}
                </li>
              ) : null}
              <li>
                {copy.summary.emailLabel}
                {formState.payload.email}
              </li>
              <li>
                {copy.summary.invoiceLabel}
                {invoiceLabels[formState.payload.invoice]}
              </li>
              {formState.payload.projectName ? (
                <li>
                  {copy.summary.projectLabel}
                  {formState.payload.projectName}
                </li>
              ) : null}
              {formState.payload.artworkGift ? (
                <li>
                  {copy.summary.artworkLabel}
                  {formState.payload.artworkGift}
                </li>
              ) : null}
            </ul>
            <p className="text-xs text-foreground/50">{copy.summary.followupNote}</p>
          </div>
        ) : null}
      </section>
    </div>
  );
}

type InvoiceOptionProps = {
  label: string;
  value: InvoicePreference;
  current: InvoicePreference;
  onSelect: (value: InvoicePreference) => void;
};

function InvoiceOption({ label, value, current, onSelect }: InvoiceOptionProps) {
  const active = current === value;
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] transition ${
        active
          ? "border-foreground bg-foreground text-background"
          : "border-foreground/20 text-foreground hover:border-foreground/40"
      }`}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}
