import { Outlet } from "react-router"
import Navbar from "./Navbar"


const BaseLayout = () => {
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    )
}

export default BaseLayout