import { RouterProvider } from "react-router-dom";
import routes from "./routes/AppRoutes";
import AOS from 'aos';
import 'aos/dist/aos.css'; // You can also use <link> for styles
// ..
AOS.init();


function App() {
  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}

export default App;
