import LargerNavBar from "./LargeNavBar";
import SmallNavBar from "./SmallNavBar";

const NavBar = () => {
  return (
    <>
      <header
        style={{
          boxShadow:
            "rgba(0, 0, 0, 0.16) 0px 10px 36px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px",
          borderBottom: "0.1px solid #3F4551",
          // background: "rgb(10, 16, 30, .99)",
        }}
        className="fixed justify-center m-0  items-center align-middle z-[1111] w-full h-[72px]  backdrop-blur-[30px]"
      >
        {/* display large screen  */}
        <LargerNavBar />

        {/* displa small screen */}
        <SmallNavBar />
      </header>
    </>
  );
};

export default NavBar;
