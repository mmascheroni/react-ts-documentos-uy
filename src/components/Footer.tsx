export default function Footer() {
    return (
        <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950/70">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
                <span className="font-medium text-slate-300">
                    Documentos UY — Herramientas de validación y prueba
                </span>
                <span>
                    Realizado por{" "}
                    <strong className="font-semibold text-slate-200">
                        mmascheroni
                    </strong>{" "}
                    · © {new Date().getFullYear()}
                </span>
            </div>
        </footer>
    );
}
