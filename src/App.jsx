import { BrowserRouter } from "react-router-dom";
import Navbar from "./layouts/navbar";
import AppRoutes from "./router";

export default function App() {
  return (
    <BrowserRouter>
          <div className="flex">
            <Navbar />
            <div className="bg-black w-full h-screen overflow-y-auto text-white">
              <div className="max-w-6xl mx-auto">
                <AppRoutes />
              </div>
            </div>
          </div>
    </BrowserRouter>
  )
}
