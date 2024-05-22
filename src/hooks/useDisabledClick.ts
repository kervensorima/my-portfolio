
const useDisabledClick = () => {
  const disabledRightClick = () => {
    const disableClick = (e: any) => {
      e.preventDefault();
    };

    document.addEventListener("contextmenu", disableClick);

    return () => {
      document.removeEventListener("contextmenu", disableClick);
    };
  };

  return {
    disabledRightClick,
  };
};

export default useDisabledClick;
