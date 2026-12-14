import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import SeoHead from "../components/seo/SeoHead";
import Container from "../components/ui/Container";
import Breadcrumb from "../components/ui/Breadcrumb";
import { useSettings, useCategories } from "../hooks/usePublicData";
import { submitEnquiry } from "../api/public";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  company: z.string().trim().optional(),
  email: z.string().trim().email("Enter a valid email address"),
  mobile: z.string().trim().min(7, "Enter a valid mobile number"),
  category: z.string().optional(),
  quantity: z.string().trim().optional(),
  message: z.string().trim().optional(),
});

export default function Contact() {
  const { data: settings } = useSettings();
  const { data: categories } = useCategories();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(enquirySchema) });

  const mutation = useMutation({
    mutationFn: submitEnquiry,
    onSuccess: () => reset(),
  });

  const onSubmit = (data) => mutation.mutate(data);

  return (
    <>
      <SeoHead title="Contact Us" description="Send us your bulk uniform requirements and get a quote within 24 hours." />

      <section className="bg-brand-900 py-14 text-center text-white">
        <Container>
          <div className="flex justify-center">
            <Breadcrumb dark items={[{ label: "Home", to: "/" }, { label: "Contact Us" }]} />
          </div>
          <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">Get in Touch</h1>
          <p className="mt-3 text-sm text-gray-200 sm:text-base">
            Send us your uniform requirements and our team will respond within 24 hours.
          </p>
        </Container>
      </section>

      <Container className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="mb-1 text-xl font-extrabold text-gray-900">Contact Information</h2>
          <p className="mb-6 text-sm text-gray-500">Reach out via phone, WhatsApp, or email.</p>
          <ul className="space-y-5">
            {settings?.phonePrimary && (
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Phone size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Phone</p>
                  <a href={`tel:${settings.phonePrimary}`} className="block text-base font-bold text-gray-900 hover:text-brand-700">
                    {settings.phonePrimary}
                  </a>
                  {settings.phoneSecondary && (
                    <a href={`tel:${settings.phoneSecondary}`} className="block text-base font-bold text-gray-900 hover:text-brand-700">
                      {settings.phoneSecondary}
                    </a>
                  )}
                </div>
              </li>
            )}
            {settings?.email && (
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Mail size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Email</p>
                  <a href={`mailto:${settings.email}`} className="text-base font-bold text-gray-900 hover:text-brand-700">
                    {settings.email}
                  </a>
                </div>
              </li>
            )}
            {settings?.addressLine1 && (
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <MapPin size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Address</p>
                  <p className="text-base font-bold text-gray-900">
                    {settings.addressLine1}, {settings.city}, {settings.state} {settings.postalCode}
                  </p>
                </div>
              </li>
            )}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-5 text-xl font-extrabold text-gray-900">Request a Bulk Quote</h2>

            {mutation.isSuccess ? (
              <div className="flex flex-col items-center gap-3 py-10 text-center">
                <CheckCircle2 size={40} className="text-green-600" />
                <p className="text-lg font-extrabold text-gray-900">Thank you! Your enquiry has been received.</p>
                <p className="text-sm text-gray-500">Our team will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Full Name *" error={errors.name}>
                  <input {...register("name")} placeholder="Your name" className="form-input" />
                </Field>
                <Field label="Company / School Name" error={errors.company}>
                  <input {...register("company")} placeholder="Organisation name" className="form-input" />
                </Field>
                <Field label="Email Address *" error={errors.email}>
                  <input {...register("email")} type="email" placeholder="you@company.com" className="form-input" />
                </Field>
                <Field label="Mobile Number *" error={errors.mobile}>
                  <input {...register("mobile")} type="tel" placeholder="+91 XXXXX XXXXX" className="form-input" />
                </Field>
                <Field label="Uniform Type" error={errors.category}>
                  <select {...register("category")} className="form-input">
                    <option value="">Select category</option>
                    {categories?.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.displayName}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </Field>
                <Field label="Quantity Required" error={errors.quantity}>
                  <input {...register("quantity")} placeholder="e.g. 300 sets" className="form-input" />
                </Field>
                <Field label="Message / Specifications" error={errors.message} full>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder="Any specific requirements, sizes, colors, logo details..."
                    className="form-input"
                  />
                </Field>

                {mutation.isError && (
                  <p className="sm:col-span-2 text-sm text-red-600">
                    Something went wrong submitting your enquiry. Please try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-md bg-accent-600 px-6 py-3 text-sm font-semibold text-white hover:bg-accent-700 disabled:opacity-60 sm:col-span-2"
                >
                  {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}

function Field({ label, error, children, full }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="mb-1.5 block text-sm font-bold text-gray-700">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error.message}</p>}
    </div>
  );
}
