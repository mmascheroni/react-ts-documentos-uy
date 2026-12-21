import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
    return (
        <div className="relative min-h-screen flex flex-col bg-slate-950 text-slate-100 overflow-x-hidden">
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-96 bg-gradient-to-b from-sky-900/25 via-sky-950/10 to-transparent"
            />

            <Navbar />

            <main className="relative z-10 flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-10">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}
