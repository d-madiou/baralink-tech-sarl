"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { cn } from "cn";
import { submitContact } from "@/app/[locale]/contact/actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@/i18n/navigation";
import {
  budgetOptions,
  type ContactErrorKey,
  type ContactInput,
  contactSchema,
  serviceOptions,
} from "@/lib/contact-schema";

const defaults: ContactInput = {
  name: "",
  company: "",
  email: "",
  phone: "",
  // empty until the user picks; zod reports "required"
  service: undefined as unknown as ContactInput["service"],
  budget: undefined as unknown as ContactInput["budget"],
  message: "",
  consent: false as unknown as true,
};

export function ContactForm() {
  const t = useTranslations("contactPage");
  const ts = useTranslations("services.items");
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: defaults,
    mode: "onTouched",
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus("idle");
    const res = await submitContact(values);
    setStatus(res.ok ? "success" : "error");
    if (res.ok) reset(defaults);
  });

  const id = (f: string) => `${uid}-${f}`;
  const err = (f: keyof ContactInput) => {
    const m = errors[f]?.message as ContactErrorKey | undefined;
    return m ? (
      <p
        id={id(`${f}-error`)}
        role="alert"
        className="mt-1.5 text-sm text-destructive"
      >
        {t(`errors.${m}`)}
      </p>
    ) : null;
  };
  const aria = (f: keyof ContactInput) => ({
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? id(`${f}-error`) : undefined,
  });
  const fieldClass =
    "h-11 rounded-md border-midnight/20 bg-mist/60 px-3 text-base focus-visible:bg-white sm:text-sm";

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border bg-card p-10 text-center"
      >
        <CheckCircle2 aria-hidden="true" className="mx-auto size-12 text-sky" />
        <h2 className="mt-5 text-2xl font-semibold">
          {t("form.successTitle")}
        </h2>
        <p className="mt-3 text-muted-foreground">{t("form.successBody")}</p>
        <Button
          variant="outline"
          className="mt-8 h-11 rounded-md px-6"
          onClick={() => setStatus("idle")}
        >
          {t("form.successAgain")}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mx-auto max-w-2xl [&_button]:scroll-mt-24 [&_input]:scroll-mt-24 [&_textarea]:scroll-mt-24"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-5">
        <h2 className="text-3xl font-medium tracking-tight">
          {t("form.title")}
        </h2>
        <p className="text-xs text-muted-foreground">
          <span aria-hidden="true" className="text-destructive">
            *
          </span>{" "}
          {t("form.required")}
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 [&>div]:min-w-0">
        <div>
          <Label htmlFor={id("name")}>
            {t("form.name")}{" "}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </Label>
          <Input
            id={id("name")}
            autoComplete="name"
            required
            className={cn(fieldClass, "mt-2")}
            {...aria("name")}
            {...register("name")}
          />
          {err("name")}
        </div>
        <div>
          <Label htmlFor={id("company")}>
            {t("form.company")}{" "}
            <span className="font-normal text-muted-foreground">
              ({t("form.companyHint")})
            </span>
          </Label>
          <Input
            id={id("company")}
            autoComplete="organization"
            className={cn(fieldClass, "mt-2")}
            {...register("company")}
          />
        </div>
        <div>
          <Label htmlFor={id("email")}>
            {t("form.email")}{" "}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </Label>
          <Input
            id={id("email")}
            type="email"
            autoComplete="email"
            required
            className={cn(fieldClass, "mt-2")}
            {...aria("email")}
            {...register("email")}
          />
          {err("email")}
        </div>
        <div>
          <Label htmlFor={id("phone")}>
            {t("form.phone")}{" "}
            <span className="font-normal text-muted-foreground">
              ({t("form.phoneHint")})
            </span>
          </Label>
          <Input
            id={id("phone")}
            type="tel"
            autoComplete="tel"
            className={cn(fieldClass, "mt-2")}
            {...aria("phone")}
            {...register("phone")}
          />
          {err("phone")}
        </div>

        <div>
          <Label htmlFor={id("service")}>
            {t("form.service")}{" "}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </Label>
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <Select
                value={field.value ?? null}
                onValueChange={(v) => field.onChange(v)}
                items={serviceOptions.map((s) => ({
                  value: s,
                  label:
                    s === "other" ? t("form.serviceOther") : ts(`${s}.title`),
                }))}
              >
                <SelectTrigger
                  id={id("service")}
                  ref={field.ref}
                  aria-required="true"
                  onBlur={field.onBlur}
                  className={cn(
                    fieldClass,
                    "mt-2 w-full data-[size=default]:h-11",
                  )}
                  {...aria("service")}
                >
                  <SelectValue placeholder={t("form.servicePlaceholder")} />
                </SelectTrigger>
                <SelectContent>
                  {serviceOptions.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s === "other"
                        ? t("form.serviceOther")
                        : ts(`${s}.title`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {err("service")}
        </div>
        <div>
          <Label htmlFor={id("budget")}>
            {t("form.budget")}{" "}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </Label>
          <Controller
            control={control}
            name="budget"
            render={({ field }) => (
              <Select
                value={field.value ?? null}
                onValueChange={(v) => field.onChange(v)}
                items={budgetOptions.map((b) => ({
                  value: b,
                  label: t(`form.budgets.${b}`),
                }))}
              >
                <SelectTrigger
                  id={id("budget")}
                  ref={field.ref}
                  aria-required="true"
                  onBlur={field.onBlur}
                  className={cn(
                    fieldClass,
                    "mt-2 w-full data-[size=default]:h-11",
                  )}
                  {...aria("budget")}
                >
                  <SelectValue placeholder={t("form.budgetPlaceholder")} />
                </SelectTrigger>
                <SelectContent>
                  {budgetOptions.map((b) => (
                    <SelectItem key={b} value={b}>
                      {t(`form.budgets.${b}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {err("budget")}
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor={id("message")}>
            {t("form.message")}{" "}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </Label>
          <Textarea
            id={id("message")}
            rows={4}
            required
            placeholder={t("form.messagePlaceholder")}
            className="mt-2 min-h-32 rounded-md border-midnight/20 bg-mist/60 p-3 text-base focus-visible:bg-white sm:text-sm"
            {...aria("message")}
            {...register("message")}
          />
          {err("message")}
        </div>

        <div className="sm:col-span-2">
          <Controller
            control={control}
            name="consent"
            render={({ field }) => (
              <div className="flex items-start gap-3">
                <Checkbox
                  id={id("consent")}
                  ref={field.ref}
                  aria-required="true"
                  checked={field.value === true}
                  onCheckedChange={(c) => field.onChange(c === true)}
                  onBlur={field.onBlur}
                  className="mt-0.5"
                  {...aria("consent")}
                />
                <div>
                  <Label
                    htmlFor={id("consent")}
                    className="block leading-relaxed font-normal"
                  >
                    {t("form.consent")}{" "}
                    <span aria-hidden="true" className="text-destructive">
                      *
                    </span>
                  </Label>
                  <Link
                    href="/legal/privacy"
                    className="mt-1 inline-block text-sm font-medium underline decoration-sky underline-offset-4"
                  >
                    {t("form.privacyLink")}
                  </Link>
                </div>
              </div>
            )}
          />
          {err("consent")}
        </div>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          {t("form.errorGeneric")}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="group mt-6 h-12 w-full rounded-full bg-navy px-7 text-[0.95rem] font-medium hover:bg-midnight sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden="true" className="animate-spin" />{" "}
            {t("form.submitting")}
          </>
        ) : (
          <>
            {t("form.submit")}
            <ArrowRight
              aria-hidden
              className="size-4 text-cyan group-hover:translate-x-1 motion-safe:transition-transform"
            />
          </>
        )}
      </Button>
    </form>
  );
}
