import { Link, useLocation } from "react-router-dom";
import { Building2, Home, IdCard } from "lucide-react";
import logoDocumentoUY from "../assets/logo-documentos-uy.png";

const NAV_ITEMS = [
    { to: "/", label: "Inicio", icon: Home },
    { to: "/cedula", label: "Cédula", icon: IdCard },
    { to: "/rut", label: "RUT", icon: Building2 },
];

export default function Navbar() {
    const { pathname } = useLocation();

    return (
        <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                <Link
                    to="/"
                    className="group flex items-center gap-2.5 focus-visible:outline-none"
                >
                    <img
                        src={logoDocumentoUY}
                        alt="Logo Documentos UY"
                        className="h-9 w-9 rounded-lg bg-white p-0.5 object-contain shadow-sm transition group-hover:scale-105"
                    />
                    <span className="text-base sm:text-lg font-bold tracking-tight text-white">
                        Documentos <span className="text-sky-400">UY</span>
                    </span>
                </Link>

                <nav className="flex items-center gap-1">
                    {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
                        const active = pathname === to;
                        return (
                            <Link
                                key={to}
                                to={to}
                                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                                    active
                                        ? "bg-sky-500/15 text-sky-300 border border-sky-500/30"
                                        : "text-slate-300 hover:text-white hover:bg-slate-800/70 border border-transparent"
                                }`}
                            >
                                <Icon className="h-4 w-4" />
                                <span className="hidden xs:inline sm:inline">
                                    {label}
                                </span>
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
