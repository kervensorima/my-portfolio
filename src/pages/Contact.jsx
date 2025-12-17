import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { toast } from "sonner";

const SOCIALMEDIAS = [
  {
    link: "https://www.linkedin.com/in/kervens-orima-a9b463227/",
    icon: <FaLinkedinIn size={22} />,
    color: "hover:bg-[#0077B5]",
    name: "LinkedIn"
  },
  {
    link: "https://github.com/kervensorima",
    icon: <FaGithub size={22} />,
    color: "hover:bg-[#333]",
    name: "GitHub"
  },
  {
    link: "https://x.com/ocodeur",
    icon: <FaTwitter size={22} />,
    color: "hover:bg-[#1DA1F2]",
    name: "Twitter"
  },
];

const Contact = () => {
  const { t } = useTranslation();
  const LINKS = t('header.links', { returnObjects: true });
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    formState: { errors, isValid },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      message: "",
      subject: "",
      email: "",
    },
    mode: "all",
  });

  const handleContact = (e) => {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);

    emailjs
      .sendForm(
        "service_r89rowq",
        "template_q27z4yo",
        formRef.current,
        "DD4k8KMRS63FDCW6-"
        
      )
      .then(
        (result) => {
          // console.log(result.text);
          setSuccess(true);
          reset();
          toast.success(`${t("contact.success")}`, {
            className: 'bg-[#0F1729] text-white border border-[#F4B526]',
            style: {
              background: "#0F1729",
              color: "white"
            }
          });
        },
        (error) => {
          // console.log(error.text);
          toast.error("Failed to send message. Please try again.", {
            className: 'bg-[#0F1729] text-white border border-red-500',
          });
        }
      )
      .finally(() => {
        setLoading(false);
        setTimeout(() => setSuccess(false), 3000);
      });
  };

  return (
    <>
      <section
        data-aos="zoom-in"
        data-aos-duration="2000"
        className="py-20 w-full bg-[#0A101E]"
        id={LINKS[6]}
      >
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold uppercase text-[#F4B526] tracking-wide mb-4">
              {t('contact.title')}
            </h1>
            <div className="w-24 mx-auto h-1 bg-gradient-to-r from-transparent via-[#F4B526] to-transparent mb-6"></div>
            <p className="text-[#a9adb8] text-lg max-w-2xl mx-auto">
              {t('contact.subtitle')}
            </p>
          </div>

          {/* Contact Container */}
          <div className="bg-[#0F1729] border border-[#1E293B] rounded-2xl overflow-hidden hover:border-[#F4B526] transition-all duration-300 hover:shadow-2xl hover:shadow-[#F4B526]/10">
            <div className="flex flex-col lg:flex-row">
              {/* Contact Info Side */}
              <div className="lg:w-2/5 bg-gradient-to-br from-[#1E293B] to-[#0F1729] p-8 lg:p-10">
                <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F4B526]/20 rounded-lg flex items-center justify-center border border-[#F4B526]/30">
                    <svg className="w-5 h-5 text-[#F4B526]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  {t("contact.h1")}
                </h2>

                {/* Email Section */}
                <div className="mb-8">
                  <div className="space-y-3">
                    <a
                      href="mailto:orimakervens21@gmail.com"
                      className="group flex items-center gap-3 text-[#a9adb8] hover:text-[#F4B526] transition-colors"
                    >
                      <span className="text-xl group-hover:scale-110 transition-transform">📧</span>
                      <span className="text-sm">orimakervens21@gmail.com</span>
                    </a>
                    <a
                      href="mailto:orimakervens375@gmail.com"
                      className="group flex items-center gap-3 text-[#a9adb8] hover:text-[#F4B526] transition-colors"
                    >
                      <span className="text-xl group-hover:scale-110 transition-transform">📧</span>
                      <span className="text-sm">orimakervens375@gmail.com</span>
                    </a>
                  </div>
                </div>

                {/* Phone Section */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <span className="text-xl">📱</span>
                    {t("contact.call")}
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="tel:+5094087224"
                      className="group flex items-center gap-3 text-[#a9adb8] hover:text-[#F4B526] transition-colors"
                    >
                      <span className="text-sm">+(509) 4087 2241</span>
                    </a>
                    <a
                      href="tel:+528117053594"
                      className="group flex items-center gap-3 text-[#a9adb8] hover:text-[#F4B526] transition-colors"
                    >
                      <span className="text-sm">+52 1 81 1705 3594</span>
                    </a>
                  </div>
                </div>

                {/* Social Media */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <span className="text-xl">🌐</span>
                    {t("contact.medias")}
                  </h3>
                  <div className="flex gap-3">
                    {SOCIALMEDIAS.map((m, i) => (
                      <a
                        href={m.link}
                        key={m.link + i}
                        target="_blank"
                        rel="noreferrer"
                        className={`group w-12 h-12 bg-[#0F1729] border border-[#F4B526]/30 rounded-xl flex items-center justify-center text-white ${m.color} transition-all duration-300 hover:scale-110 hover:border-[#F4B526]`}
                        title={m.name}
                      >
                        {m.icon}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Decorative Element */}
                <div className="mt-12 pt-8 border-t border-[#F4B526]/20">
                  <div className="flex items-center gap-2 text-[#a9adb8] text-sm">
                    <div className="w-2 h-2 bg-[#F4B526] rounded-full animate-pulse"></div>
                    <span>Available for freelance projects</span>
                  </div>
                </div>
              </div>

              {/* Form Side */}
              <div className="lg:w-3/5 p-8 lg:p-10">
                <div ref={formRef} className="space-y-6">
                  {/* Name and Email Row */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block mb-2 text-sm font-medium text-[#a9adb8]">
                        {t('contact.form.name.title')}
                      </label>
                      <input
                        className="w-full bg-[#1E293B] border border-[#F4B526]/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#F4B526] focus:ring-2 focus:ring-[#F4B526]/20 transition-all"
                        name="name"
                        id="name"
                        type="text"
                        placeholder={`${t('contact.form.name.placeholder')}`}
                        {...register("name", {
                          maxLength: { value: 100, message: "Name is too long" },
                          minLength: { value: 2, message: "Name is too short" },
                          required: { value: true, message: "Name is required" },
                        })}
                      />
                      {errors?.name && (
                        <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                          <span>⚠️</span> {errors?.name?.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block mb-2 text-sm font-medium text-[#a9adb8]">
                        {t('contact.form.email.title')}
                      </label>
                      <input
                        className="w-full bg-[#1E293B] border border-[#F4B526]/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#F4B526] focus:ring-2 focus:ring-[#F4B526]/20 transition-all"
                        name="email"
                        id="email"
                        type="email"
                        placeholder={`${t('contact.form.email.placeholder')}`}
                        {...register("email", {
                          maxLength: { value: 100, message: "Email is too long" },
                          minLength: { value: 6, message: "Email is too short" },
                          required: { value: true, message: "Email is required" },
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address"
                          }
                        })}
                      />
                      {errors?.email && (
                        <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                          <span>⚠️</span> {errors?.email?.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block mb-2 text-sm font-medium text-[#a9adb8]">
                      {t('contact.form.subject.title')}
                    </label>
                    <input
                      className="w-full bg-[#1E293B] border border-[#F4B526]/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#F4B526] focus:ring-2 focus:ring-[#F4B526]/20 transition-all"
                      name="subject"
                      id="subject"
                      type="text"
                      placeholder={`${t('contact.form.subject.placeholder')}`}
                      {...register("subject", {
                        maxLength: { value: 200, message: "Subject is too long" },
                        minLength: { value: 20, message: "Subject is too short" },
                        required: { value: true, message: "Subject is required" },
                      })}
                    />
                    {errors?.subject && (
                      <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <span>⚠️</span> {errors?.subject?.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block mb-2 text-sm font-medium text-[#a9adb8]">
                      {t('contact.form.message.title')}
                    </label>
                    <textarea
                      {...register("message", {
                        maxLength: { value: 5000, message: "Message is too long" },
                        minLength: { value: 20, message: "Message is too short" },
                        required: { value: true, message: "Message is required" },
                      })}
                      rows={5}
                      name="message"
                      id="message"
                      placeholder={`${t('contact.form.message.placeholder')}`}
                      className="w-full bg-[#1E293B] border border-[#F4B526]/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#F4B526] focus:ring-2 focus:ring-[#F4B526]/20 transition-all resize-none"
                    />
                    {errors?.message && (
                      <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <span>⚠️</span> {errors?.message?.message}
                      </p>
                    )}
                  </div>

                  {/* Success Message */}
                  {success && (
                    <div className="bg-[#F4B526]/10 border border-[#F4B526]/30 rounded-lg py-3 px-4 text-[#F4B526] text-sm flex items-center gap-2">
                      <span className="text-lg">✓</span>
                      <span>{t("contact.success")}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    disabled={loading}
                    type="button"
                    onClick={handleContact}
                    className="group w-full bg-[#F4B526] hover:bg-[#fec544] disabled:bg-gray-600 disabled:cursor-not-allowed text-[#0a101e] font-semibold py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#F4B526]/50 flex items-center justify-center gap-2"
                  >
                    {!loading ? (
                      <>
                        <span className="uppercase">{t('contact.form.buttonTitle')}</span>
                        <svg 
                          className="w-5 h-5 transition-transform group-hover:translate-x-1" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-[#0a101e] border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </div>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;