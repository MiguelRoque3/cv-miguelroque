import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaUser, FaBook, FaBriefcase, FaPhone, FaCode, FaBars, FaCaretLeft} from "react-icons/fa";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navItemClass = ({ isActive }) =>
        `border-4 border-gray-800 flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 font-semibold ${
        isActive
            ? "bg-gray-500 text-white shadow-inner w-60 relative"
            : "bg-gray-700 text-white hover:bg-gray-600"
        }`;
    
    const navItemClass2 = ({ isActive }) =>
        `w-17 h-17 border-5 border-gray-800 rounded-full flex items-center justify-center gap-2 px-4 py-2 my-1 transition-all duration-600 font-semibold  ${
        isActive
            ? "bg-gray-400 text-white shadow-inner outline relative bottom-3 w-20 h-20"
            : "bg-gray-600 text-white hover:bg-gray-400"
        }`;

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="xl:hidden max-md:hidden fixed top-2 left-2 z-40 p-2 bg-gray-700 text-white rounded-lg shadow-lg opacity-70 cursor-pointer hover:opacity-100"
            >
                <FaBars className="w-8 h-8" />
            </button>
            <aside
                className={`fixed top-0 left-0 z-40 h-[100vh] w-64 bg-gray-800 transform transition-transform duration-300 xl:relative xl:translate-x-0 flex flex-wrap justify-center items-center ${
                isOpen ? "translate-x-0" : "-translate-x-[300px]"
                }`}
            >
                <div className="flex">
                    <div className="flex flex-col items-center py-6 text-center justify-center">
                        <div className="md-h w-55 h-55 rounded-full border-4 border-cyan-400 overflow-hidden mb-4">
                            <img src="foto.ico" alt="Miguel Angel Roque Huich" className="w-full h-full object-cover" />
                        </div>
                        <h1 className="text-cyan-400 font-bold text-lg">Miguel Angel Roque Huich</h1>
                        <p className="text-white text-sm mb-6 px-4">Diseño y Desarrollo de Software</p>

                        <nav className="w-full px-6 space-y-3">
                            <NavLink to="/" end className={navItemClass}>
                                <FaUser />
                                Sobre Mí
                            </NavLink>
                            <NavLink to="/knowledge" className={navItemClass}>
                                <FaBook />
                                Mis Conocimientos
                            </NavLink>
                            <NavLink to="/experience" className={navItemClass}>
                                <FaBriefcase />
                                Mi Experiencia
                            </NavLink>
                            <NavLink to="/portfolio" className={navItemClass}>
                                <FaCode />
                                Mi Portfolio
                            </NavLink>
                            <NavLink to="/contact" className={navItemClass}>
                                <FaPhone />
                                Contáctame
                            </NavLink>
                        </nav>
                    </div>
                    <div className="h-[100vh] text-white text-xl  flex absolute justify-center items-center left-63 top-0">
                        <button
                        onClick={() => setIsOpen(false)}
                        className="xl:hidden text-white text-xl bg-gray-700 h-50 rounded-r-2xl cursor-pointer"
                        >
                            <FaCaretLeft className="w-10 h-10" />
                        </button>
                    </div>
                </div>
            </aside>
            <nav className="md:hidden w-full flex fixed z-50 bottom-0 bg-gray-800 justify-evenly">
                <NavLink to="/" end className={navItemClass2}>
                    <FaUser className="w-7 h-7" />
                </NavLink>
                <NavLink to="/knowledge" className={navItemClass2}>
                    <FaBook className="w-7 h-7" />
                </NavLink>
                <NavLink to="/experience" className={navItemClass2}>
                    <FaBriefcase className="w-7 h-7" />
                </NavLink>
                <NavLink to="/portfolio" className={navItemClass2}>
                    <FaCode className="w-7 h-7" />
                </NavLink>
                <NavLink to="/contact" className={navItemClass2}>
                    <FaPhone className="w-7 h-7" />
                </NavLink>
            </nav>
        </>
    );
}
