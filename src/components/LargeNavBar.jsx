import { LINKS } from "../constants/constant";
import Logo from "./Logo";
import { FaPhone } from "react-icons/fa";

const LargerNavBar = () => {
  return (
    <>
      <nav className="xl:flex h-[70px] lg:flex hidden  align-middle items-center w-full justify-between lx:px-14 lg:px-10 px-4 bg-[rgb(10, 16, 30)]">
        {/* render the section that contains my name and a logo */}
        <Logo />

        <div  className="flex gap-2.5 align-middle items-center justify-center">
          {LINKS.map((v,i) => (
            <a
              key={v+i}

              className="cursor-pointer text-[13.5px] transition-all duration-100 ease-in-out hover:text-[#A9ADB8] font-medium uppercase mx-1"
              href={`#${v.toLowerCase()}`}
            >
              {v}
            </a>
          ))}
        </div>

        <div className="text-[16px] text-[#f4b526] flex justify-start gap-1 items-center">
          <FaPhone size={16} />
          <a href="tel:+509 4087 2241">+509 4087 2241</a>
        </div>

      </nav>
    </>
  );
};

export default LargerNavBar;
