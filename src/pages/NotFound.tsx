import { Link } from "react-router-dom";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";

export default function NotFound() {
    return (
        <Card className="max-w-md mx-auto my-12 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/80 text-sky-400">
                <FileQuestion className="h-6 w-6" />
            </div>
            <div className="space-y-1">
                <h1 className="text-xl font-bold text-white">
                    404 — Página no encontrada
                </h1>
                <p className="text-sm text-slate-400">
                    La ruta que buscás no existe o fue movida.
                </p>
            </div>
            <Link to="/" className="inline-block pt-1">
                <Button>
                    <ArrowLeft className="h-4 w-4" />
                    Volver al inicio
                </Button>
            </Link>
        </Card>
    );
}
