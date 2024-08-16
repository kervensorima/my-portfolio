import emailjs from "@emailjs/browser";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";


import {
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
// import { CODE, SERVICES_NAME, TEMPLATE_NAME } from "../constants/constant";
import { toast } from "sonner";




const SOCIALMEDIAS = [
  {
    link: "https://www.linkedin.com/in/kervens-orima-a9b463227/",
    icon: <FaLinkedinIn className="text-[#348de1] hover:text-[]" size={25} />,
  },
  {
    link: "https://github.com/keke-ocodeur",
    icon: <FaGithub className="text-[#090c15] hover:text-[]" size={25} />
    ,
  },
  {
    link: "htpps://x.com/ocodeur",
    icon: <FaTwitter className="text-[#0788FF] hover:text-[]" size={25} />,
  },
];


const Contact = () => {
  const { t } = useTranslation()
  const LINKS = t('header.links', { returnObjects: true })

  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    formState: { errors, isValid },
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
          console.log(result.text);
          setLoading(false);
          setSuccess(true);
          toast.success(`${t("contact.success")}`, {
            // description: ""
            className:'bg-[#05223D] text-white',
            style: {
              background:"#05223D]",
              color:"white"
            }
          })
        },
        (error) => {
          // alert(error)
          console.log(error.text);
          setLoading(false);
        }
      )
      .finally(() => {
        setLoading(false);
        setSuccess(false);
      });
  };

  return (
    <>
      <section
        data-aos="zoom-in"
        data-aos-duration="2000"
        className="py-[4.5rem] w-full"
        id={LINKS[6]}
      // style={{border:"1px solid blue"}}
      >

        <div className="xl:w-[85%] px-5  lg:w-[90%] md:w-[100%] m-auto w-full rounded-[10px] mb-5">
          <header
            style={{
              border: "1px solid #053C6E",
            }}
            className="bg-[#05223D] px-3 py-8  rounded-tl-[10px] rounded-tr-[10px] text-center"
          >
            {/* <img
              src={picture}
              style={{
                border: "1px solid #052E55",
              }}
              alt="kervens portfolio contact"
              className="absolute  h-[260px] my-8 z-10 p-2  mx-6 w-[250px] object-cover rounded-[15%]"
            /> */}
            <h1 className="text-[26px] md:pl-0 md:text-center font-semibold capitalize py-1">
              {t('contact.title')}
            </h1>
            <div className="py-1 px-8 text-[14px]  text-[#CFD5DA] text-center">
              {t('contact.subtitle')}
            </div>
          </header>

          <section
            style={{
              border: "1px solid #053C6E",
            }}
            className="bg-[#052E55] flex justify-center align-middle gap-4 items-center xl:flex-nowrap lg:flex-nowrap flex-wrap rounded-bl-[10px] rounded-br-[10px]"
          >
            <div className="xl:w-[40%] lg:w-[40%] md:w-full  xl:px-8 lg:px-8 px-2 sm:w-full">

              <h1 className="text-[18px] text-[#7C95AA] uppercase">
                {t("contact.h1")}
              </h1>
              <a
                href="mailto:orimakervens21@gmail.com"
                className="py-1  lowercase text-[14px] block"
              >
                orimakervens21@gmail.com
              </a>
              <a
                href="mailto:orimakervens375@gmail.com"
                className="py-1  lowercase text-[14px] block"
              >
                orimakervens375@gmail.com
              </a>

              <div className="text-[18px] text-[#7C95AA] uppercase mt-4 mb-2">
                {t("contact.call")}
              </div>
              <a
                href="tel: +(509)4087 2241"
                className="py-1  lowercase text-[14px] block"
              >
                +(509)4087 2241
              </a>
              <a
                href="tel:+(509)3734 7727"
                className="py-1  lowercase text-[14px] block"
              >
                +(509)3734 7727
              </a>

              <div className="my-3">
                <div className="text-[14px] text-[#7C95AA] uppercase mt-4 mb-2">
                  {t("contact.medias")}
                </div>

                <div className="flex justify-start align-middle gap-3 my-4">
                  {SOCIALMEDIAS.map((m, i) => (
                    <a
                      href={m.link}
                      key={m.link + i}
                      target="_blank"
                      className=" rounded-[50%]"
                      rel="noreferrer"
                    >
                      {m.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form
              id="form"
              ref={formRef}
              noValidate
              onSubmit={handleContact}
              className="xl:w-[60%] lg:w-[60%] md:w-full w-full w px-4 mb-5 mt-5"
            >
              <div className="grid xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-1 gap-2">
                <div className="my-2">
                  <label htmlFor="name" className="block my-1 text-[#B7C4D0]">
                    {t('contact.form.name.title')}
                  </label>
                  <input
                    style={{
                      border: "1.5px solid #123C63",
                    }}
                    className="block w-full bg-[#123556] px-4 py-3 rounded-sm outline-none border-none"
                    name="name"
                    id="name"
                    type="text"
                    placeholder={`${t('contact.form.name.placeholder')}`}
                    {...register("name", {
                      maxLength: { value: 100, message: "max length erro" },
                      minLength: { value: 2, message: "min length error" },
                      required: { value: true, message: "required" },
                    })}
                  />
                  {errors?.name && (
                    <div className="text-[10px] font-normal text-red-400">
                      {errors?.name?.message}.
                    </div>
                  )}
                </div>

                <div className="my-2">
                  <label htmlFor="email" className="block my-1 text-[#B7C4D0]">
                    {t('contact.form.email.title')}
                  </label>
                  <input
                    style={{
                      border: "1.5px solid #123C63",
                    }}
                    className="block w-full bg-[#123556] px-4 py-3 rounded-sm outline-none border-none"
                    name="email"
                    id="email"
                    type="email"
                    placeholder={`${t('contact.form.email.placeholder')}`}
                    {...register("email", {
                      maxLength: { value: 100, message: "max length error" },
                      minLength: { value: 6, message: "min length error" },
                      required: { value: true, message: "required" },
                      email: true,
                    })}
                  />
                  {errors?.email && (
                    <div className="text-[10px] font-normal text-red-400">
                      {errors?.email?.message}.
                    </div>
                  )}
                </div>
              </div>

              <div className="my-2">
                <label htmlFor="subject" className="block my-1 text-[#B7C4D0]">
                  {t('contact.form.subject.title')}

                </label>
                <input
                  style={{
                    border: "1.5px solid #123C63",
                  }}
                  className="block w-full bg-[#123556] px-4 py-3 rounded-sm outline-none border-none"
                  name="subject"
                  id="subject"
                  type="subject"
                  placeholder={`${t('contact.form.subject.placeholder')}`}
                  {...register("subject", {
                    maxLength: { value: 200, message: "max length error" },
                    minLength: { value: 20, message: "min length error" },
                    required: { value: true, message: "required" },
                  })}
                />
                {errors?.subject && (
                  <div className="text-[10px] font-normal text-red-400">
                    {errors?.subject?.message}.
                  </div>
                )}
              </div>

              <div className="mt-2">
                <label htmlFor="message" className="block my-1 text-[#B7C4D0]">
                  {t('contact.form.message.title')}
                </label>
                <textarea
                  style={{
                    border: "1.5px solid #123C63",
                  }}
                  {...register("message", {
                    maxLength: { value: 5000, message: "max length error" },
                    minLength: { value: 20, message: "min length error" },
                    required: { value: true, message: "required" },
                  })}
                  rows={4}
                  cols={12}
                  name="message"
                  id="message"
                  placeholder={`${t('contact.form.message.placeholder')}`}
                  className="w-full mt-5 bg-[#123556] px-4 py-3 rounded-sm outline-none border-none">
                </textarea>
                {errors?.message && (
                  <div className="text-[10px] font-normal text-red-400">
                    {errors?.message?.message}.
                  </div>
                )}
              </div>

              {success && (
                <div className="bg-[rgb(16, 22, 36)] py-4 px-3 rounded-md text-start text-[10px]">
                  {t("contact.success")}.
                </div>
              )}

              <button
                disabled={loading}
                type="submit"
                className="block w-full disabled:bg-blue-100 text-center font-semibold uppercase  hover:text-white transition-all ease-in-out duration-1000 my-3 bg-[#0788FF] py-3 px-10 rounded-[20px] border-none outline-none"
              >
                {/* hover:bg-[#000000] */}
                {!loading ? (
                  <>
                    <span>
                      {t('contact.form.buttonTitle')}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="">...</span>
                  </>
                )}
              </button>
            </form>
          </section>
        </div>
      </section>
    </>
  );
};

export default Contact;
