import { Route, Routes } from "react-router-dom";
import Home from "../pages/home";
import Knowladge from "../pages/knowledge";
import Experience from "../pages/experience";
import Portfolio from "../pages/Portfolio";
import Contact from "../pages/contact";

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/knowledge" element={<Knowladge/>} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
        </Routes>
    )
}
