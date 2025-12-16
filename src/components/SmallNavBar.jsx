import LanguagesCard from "./LanguagesCard";
import Logo from "./Logo";

import { useState } from "react";
import { FaBars, FaPhone, FaTimes } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const SmallNavBar = () => {

  const { t } = useTranslation();

  const [toggle, setToggle] = useState(false);

  const LINKS = t('header.links', { returnObjects: true })

  const handleToggleMenu = () => {
    setToggle(!toggle);
  };

  return (
    <>
      <nav className="xl:hidden lg:hidden block w-full  h-auto items-center">
        <div className="flex justify-between  items-center align-middle gap-2 pt-4 px-4">
          <Logo />

          {toggle ? (
            <FaTimes
              onClick={handleToggleMenu}
              size={25}
              className="font-medium text-[#A9ADB8] cursor-pointer transition-all ease-in-out duration-1000"
            />
          ) : (
            <FaBars
              onClick={handleToggleMenu}
              size={25}
              className="font-medium text-[#A9ADB8] cursor-pointer transition-all ease-in-out duration-1000"
            />
          )}
        </div>

        {toggle && (
          <div
            style={{
              boxShadow:
                "rgba(0, 0, 0, 0.16) 0px 10px 36px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px",
              borderBottom: "2.5 solid #A9ADB8",
              background: "rgb(10, 16, 30, .99)",
            }}
            className="transition-all ease-in-out duration-1000  my-[1.11rem] w-full backdrop-blur-[30px]"
          >
            <div className="py-1">
              {LINKS.map((v, i) => (
                <a
                  onClick={() => {
                    setToggle(false);
                  }}
                  key={v + i}
                  className="block px-8 py-3 text-[#A9ADB8] cursor-pointer text-[13.5px] transition-all duration-100 ease-in-out hover:text-[#A9ADB8] font-medium uppercase mx-1"
                  href={`#${v.toLowerCase()}`}
                >
                  {v}
                </a>
              ))}

            </div>


            <div className="text-[16px] text-[#f4b526] flex justify-start gap-1 items-center px-8 py-6">
              <FaPhone size={16} />
              <a href="tel: +52 1 81 1705 3594">
                +52 1 81 1705 3594
              </a>
              <LanguagesCard />

            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default SmallNavBar;
