import { Route, createBrowserRouter, createRoutesFromElements } from "react-router-dom"
import Main from "../pages/Main"



const routes = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<Main/>} />
    ),
    { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" }
)

export default routes