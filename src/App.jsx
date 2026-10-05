import { RouterProvider } from "react-router-dom";
import { Suspense, useEffect } from "react";

import routes from "./routes/AppRoutes";
import useDisabledClick from "./hooks/useDisabledClick"
import AOS from 'aos';

import './i18n'
import 'aos/dist/aos.css'; // You can also use <link> for styles
// ..
AOS.init({ once: true, duration: 700, easing: "ease-out-cubic", offset: 60 });


function App() {

  const { disabledRightClick } = useDisabledClick()
  
  useEffect(() => {

    disabledRightClick()

  }, [disabledRightClick])
  return (
    <>
      <Suspense fallback="loading">
        <RouterProvider router={routes} />
      </Suspense>
    </>
  );
}

export default App;
