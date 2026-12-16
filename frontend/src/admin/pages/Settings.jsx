import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { CheckCircle2 } from "lucide-react";
import FormField from "../components/FormField";
import ImageUploadField from "../components/ImageUploadField";
import Spinner from "../../components/ui/Spinner";
import { settingsApi } from "../../api/admin";

function Section({ title, children }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm shadow-gray-200/60">
      <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-brand-700">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-brand-500 to-accent-600" />
        {title}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}

export default function Settings() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "settings"], queryFn: settingsApi.get });
  const [serverError, setServerError] = useState("");
  const [saved, setSaved] = useState(false);

  const { register, handleSubmit, watch, setValue } = useForm({ values: data });

  const updateMutation = useMutation({
    mutationFn: settingsApi.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "settings"] });
      queryClient.invalidateQueries({ queryKey: ["settings"] }); // public site cache too
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to save settings"),
  });

  if (isLoading) return <Spinner />;

  const onSubmit = (formData) => {
    setServerError("");
    updateMutation.mutate(formData);
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-gray-900">Site Settings</h1>
        {saved && (
          <span className="flex items-center gap-1.5 text-sm font-medium text-green-600">
            <CheckCircle2 size={16} /> Saved
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Section title="Business Info">
          <FormField label="Site Name">
            <input {...register("siteName")} className="form-input" />
          </FormField>
          <FormField label="Tagline">
            <input {...register("tagline")} className="form-input" />
          </FormField>
          <FormField label="Logo" full>
            <ImageUploadField fit="contain" value={watch("logoUrl")} onChange={(v) => setValue("logoUrl", v)} />
          </FormField>
          <FormField label="ISO Certification">
            <input {...register("isoCertification")} className="form-input" />
          </FormField>
          <FormField label="Years of Experience">
            <input {...register("yearsExperience")} className="form-input" />
          </FormField>
          <FormField label="Established Year">
            <input {...register("establishedYear")} className="form-input" />
          </FormField>
        </Section>

        <Section title="Contact">
          <FormField label="Primary Phone">
            <input {...register("phonePrimary")} className="form-input" />
          </FormField>
          <FormField label="Secondary Phone">
            <input {...register("phoneSecondary")} className="form-input" />
          </FormField>
          <FormField label="Email">
            <input {...register("email")} type="email" className="form-input" />
          </FormField>
          <FormField label="WhatsApp Number" hint="digits only with country code, e.g. 919243330021">
            <input {...register("whatsappNumber")} className="form-input" />
          </FormField>
          <FormField label="Opening Hours">
            <input {...register("openingHours")} className="form-input" />
          </FormField>
        </Section>

        <Section title="Address">
          <FormField label="Address Line 1" full>
            <input {...register("addressLine1")} className="form-input" />
          </FormField>
          <FormField label="Address Line 2" full>
            <input {...register("addressLine2")} className="form-input" />
          </FormField>
          <FormField label="City">
            <input {...register("city")} className="form-input" />
          </FormField>
          <FormField label="State">
            <input {...register("state")} className="form-input" />
          </FormField>
          <FormField label="Postal Code">
            <input {...register("postalCode")} className="form-input" />
          </FormField>
          <FormField label="Country">
            <input {...register("country")} className="form-input" />
          </FormField>
        </Section>

        <Section title="Social Links">
          <FormField label="Facebook URL">
            <input {...register("facebookUrl")} className="form-input" />
          </FormField>
          <FormField label="Instagram URL">
            <input {...register("instagramUrl")} className="form-input" />
          </FormField>
          <FormField label="Twitter / X URL">
            <input {...register("twitterUrl")} className="form-input" />
          </FormField>
          <FormField label="YouTube URL">
            <input {...register("youtubeUrl")} className="form-input" />
          </FormField>
          <FormField label="LinkedIn URL">
            <input {...register("linkedinUrl")} className="form-input" />
          </FormField>
        </Section>

        <Section title="Footer Call-to-Action">
          <FormField label="CTA Title">
            <input {...register("footerCtaTitle")} className="form-input" />
          </FormField>
          <FormField label="CTA Subtitle">
            <input {...register("footerCtaSubtitle")} className="form-input" />
          </FormField>
          <FormField label="Footer Tagline" full>
            <input {...register("footerTagline")} className="form-input" />
          </FormField>
        </Section>

        {serverError && <p className="text-sm text-red-600">{serverError}</p>}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="rounded-lg bg-gradient-to-r from-brand-600 to-brand-700 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg disabled:opacity-60"
          >
            {updateMutation.isPending ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
