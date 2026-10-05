import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FaEnvelope, FaPaperPlane, FaPhone } from "react-icons/fa6";
import { toast } from "sonner";
import SectionHeading from "../components/SectionHeading";
import { CONTACT, SOCIALS } from "../constants/constant";

const Field = ({ label, error, children }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
    {children}
    {error && <span className="mt-1.5 block text-xs text-red-400">{error}</span>}
  </label>
);

const Contact = () => {
  const { t } = useTranslation();
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "", email: "", subject: "", message: "" },
    mode: "onTouched",
  });

  const onSubmit = () => {
    setLoading(true);
    emailjs
      .sendForm("service_r89rowq", "template_q27z4yo", formRef.current, "DD4k8KMRS63FDCW6-")
      .then(
        () => {
          reset();
          toast.success(t("contact.success"));
        },
        () => {
          toast.error(t("contact.error"));
        }
      )
      .finally(() => setLoading(false));
  };

  return (
    <section id="contact" className="section bg-white/[0.015]">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("contact.eyebrow")}
          title={t("contact.title")}
          subtitle={t("contact.subtitle")}
        />

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <aside data-aos="fade-right" className="card flex flex-col gap-8 p-7 md:p-8">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                <FaEnvelope className="text-gold" /> {t("contact.h1")}
              </h3>
              <ul className="mt-3 space-y-2">
                {CONTACT.emails.map((email) => (
                  <li key={email}>
                    <a href={`mailto:${email}`} className="text-white hover:text-gold">
                      {email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                <FaPhone className="text-gold" /> {t("contact.call")}
              </h3>
              <ul className="mt-3 space-y-2">
                {CONTACT.phones.map((phone) => (
                  <li key={phone.href}>
                    <a href={phone.href} className="text-white hover:text-gold">
                      {phone.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                {t("contact.medias")}
              </h3>
              <div className="mt-3 flex gap-2">
                {SOCIALS.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-slate-300 transition-colors hover:border-gold/50 hover:text-gold"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-auto flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] px-4 py-3 text-sm text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {t("contact.available")}
            </div>
          </aside>

          <form
            ref={formRef}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            data-aos="fade-left"
            className="card space-y-5 p-7 md:p-8"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field label={t("contact.form.name.title")} error={errors.name?.message}>
                <input
                  className="input"
                  type="text"
                  placeholder={t("contact.form.name.placeholder")}
                  {...register("name", {
                    required: t("contact.validation.required"),
                    minLength: { value: 2, message: t("contact.validation.short") },
                    maxLength: { value: 100, message: t("contact.validation.long") },
                  })}
                />
              </Field>
              <Field label={t("contact.form.email.title")} error={errors.email?.message}>
                <input
                  className="input"
                  type="email"
                  placeholder={t("contact.form.email.placeholder")}
                  {...register("email", {
                    required: t("contact.validation.required"),
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: t("contact.validation.email"),
                    },
                  })}
                />
              </Field>
            </div>

            <Field label={t("contact.form.subject.title")} error={errors.subject?.message}>
              <input
                className="input"
                type="text"
                placeholder={t("contact.form.subject.placeholder")}
                {...register("subject", {
                  required: t("contact.validation.required"),
                  minLength: { value: 3, message: t("contact.validation.short") },
                  maxLength: { value: 200, message: t("contact.validation.long") },
                })}
              />
            </Field>

            <Field label={t("contact.form.message.title")} error={errors.message?.message}>
              <textarea
                rows={6}
                className="input"
                placeholder={t("contact.form.message.placeholder")}
                {...register("message", {
                  required: t("contact.validation.required"),
                  minLength: { value: 10, message: t("contact.validation.short") },
                  maxLength: { value: 5000, message: t("contact.validation.long") },
                })}
              />
            </Field>

            <button type="submit" disabled={loading} className="btn-primary w-full !py-4">
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
                  {t("contact.sending")}
                </>
              ) : (
                <>
                  {t("contact.form.buttonTitle")}
                  <FaPaperPlane size={13} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
