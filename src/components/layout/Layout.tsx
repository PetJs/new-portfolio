import { Outlet } from "react-router-dom"
import Navbar from "../Navbar";


const Layout = () => {
    return(
        <div className="min-h-screen realtive flex flex-col w-full bg-bgPrimary text-textPrimary ">
            <div className="fixed top-0 w-full">
                <Navbar />
            </div>

            <div className="pt-14">
                <Outlet />
            </div>
        </div>
    )
}

export default Layout;