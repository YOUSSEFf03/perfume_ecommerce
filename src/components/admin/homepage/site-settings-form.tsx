"use client";

import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SectionCard } from "@/components/admin/shared/section-card";
import { FormSkeleton } from "@/components/admin/shared/loading-skeleton";
import { ErrorState } from "@/components/admin/shared/error-state";
import { siteSettingsSchema, type SiteSettingsFormValues } from "@/lib/admin/validation/site-settings";
import { useSiteSettingsQuery, useUpdateSiteSettings } from "@/lib/admin/hooks/use-site-settings";
import { getFriendlyErrorMessage } from "@/lib/admin/api/errors";
import { HeroImageUploader } from "./hero-image-uploader";

export function SiteSettingsForm() {
  const settings = useSiteSettingsQuery();
  const updateSettings = useUpdateSiteSettings();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SiteSettingsFormValues>({
    resolver: zodResolver(siteSettingsSchema),
    values: settings.data
      ? {
          heroTitle: settings.data.heroTitle,
          heroSubtitle: settings.data.heroSubtitle,
          whatsappNumber: settings.data.whatsappNumber,
          browseCollectionText: settings.data.browseCollectionText,
        }
      : undefined,
  });

  const heroTitle = useWatch({ control, name: "heroTitle" });
  const heroSubtitle = useWatch({ control, name: "heroSubtitle" });
  const browseCollectionText = useWatch({ control, name: "browseCollectionText" });

  if (settings.isLoading) {
    return <FormSkeleton fields={4} />;
  }

  if (settings.isError || !settings.data) {
    return <ErrorState message={getFriendlyErrorMessage(settings.error)} onRetry={() => settings.refetch()} />;
  }

  function onSubmit(values: SiteSettingsFormValues) {
    updateSettings.mutate(values, {
      onSuccess: () => toast.success("Homepage updated."),
      onError: (error) => toast.error(getFriendlyErrorMessage(error)),
    });
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 lg:col-span-2" noValidate>
        <SectionCard title="Hero Content" description="The first thing visitors see on your homepage.">
          <div className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="heroTitle">Hero title</Label>
              <Input id="heroTitle" aria-invalid={!!errors.heroTitle} {...register("heroTitle")} />
              {errors.heroTitle && (
                <p role="alert" className="text-xs text-destructive">
                  {errors.heroTitle.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="heroSubtitle">Hero subtitle</Label>
              <Textarea id="heroSubtitle" rows={3} aria-invalid={!!errors.heroSubtitle} {...register("heroSubtitle")} />
              {errors.heroSubtitle && (
                <p role="alert" className="text-xs text-destructive">
                  {errors.heroSubtitle.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="browseCollectionText">Button text</Label>
              <Input
                id="browseCollectionText"
                aria-invalid={!!errors.browseCollectionText}
                {...register("browseCollectionText")}
              />
              {errors.browseCollectionText && (
                <p role="alert" className="text-xs text-destructive">
                  {errors.browseCollectionText.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label>Hero background image</Label>
              <HeroImageUploader currentPath={settings.data.heroImagePath} />
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Contact" description="Where WhatsApp inquiries are sent.">
          <div className="space-y-1.5">
            <Label htmlFor="whatsappNumber">WhatsApp number</Label>
            <Input
              id="whatsappNumber"
              placeholder="961XXXXXXXX"
              aria-invalid={!!errors.whatsappNumber}
              {...register("whatsappNumber")}
            />
            <p className="text-xs text-muted-foreground">E.164 format, digits only — no + or leading zeros.</p>
            {errors.whatsappNumber && (
              <p role="alert" className="text-xs text-destructive">
                {errors.whatsappNumber.message}
              </p>
            )}
          </div>
        </SectionCard>

        <div className="flex items-center justify-end gap-3">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ExternalLink className="size-3.5" />
            View live site
          </Link>
          <Button type="submit" disabled={updateSettings.isPending}>
            {updateSettings.isPending && <Loader2 className="size-4 animate-spin" />}
            Save Changes
          </Button>
        </div>
      </form>

      <SectionCard title="Preview" description="Approximate — view the live site for the exact result.">
        <div className="rounded-xl border border-border bg-gradient-to-br from-ivory to-beige p-8 text-center">
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold-dark">Quick Chic</span>
          <h3 className="mt-3 text-xl font-semibold text-ink">{heroTitle || "Hero title"}</h3>
          <p className="mx-auto mt-3 max-w-xs text-sm text-muted-foreground">
            {heroSubtitle || "Hero subtitle"}
          </p>
          <span className="mt-5 inline-block rounded-full bg-ink px-6 py-2.5 text-xs uppercase tracking-wide text-ivory">
            {browseCollectionText || "Browse Collection"}
          </span>
        </div>
      </SectionCard>
    </div>
  );
}
