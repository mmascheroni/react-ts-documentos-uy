import { useState } from "react";
import { Link } from "react-router-dom";
import {
    Building2,
    Dices,
    IdCard,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

import { formatearCedula, generarCedulaAleatoria } from "../services/ci";
import { formatRut, generateRutAleatorio } from "../services/rut";

import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { CopyButton } from "../components/CopyButton";

const TOOLS = [
    {
        to: "/cedula",
        title: "Cédula de Identidad",
        badge: "8 dígitos · Módulo 10",
        description:
            "Validá cédulas con o sin guion, verificá su dígito verificador o generá números válidos para pruebas.",
        icon: IdCard,
    },
    {
        to: "/rut",
        title: "RUT (DGI)",
        badge: "12 dígitos · Módulo 11",
        description:
            "Comprobá números de RUT empresariales desglosando empresa y sucursal, o generá RUTs aleatorios y manuales.",
        icon: Building2,
    },
];

export default function Home() {
    const [quickCi, setQuickCi] = useState(() => generarCedulaAleatoria());
    const [quickRut, setQuickRut] = useState(() => generateRutAleatorio());

    return (
        <div className="space-y-8">
            <section className="text-center max-w-2xl mx-auto space-y-3 pt-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
                    Utilidades para desarrollo y QA en Uruguay
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    Validación y generación de{" "}
                    <span className="text-sky-400">CI y RUT</span>
                </h1>
                <p className="text-sm sm:text-base text-slate-400">
                    Comprobá dígitos verificadores, corregí documentos inválidos
                    y generá datos de prueba listos para copiar con o sin
                    formato.
                </p>
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
                {TOOLS.map(({ to, title, badge, description, icon: Icon }) => (
                    <Card
                        key={to}
                        className="flex flex-col justify-between gap-5 transition hover:border-slate-700"
                    >
                        <div className="space-y-3 text-left">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/15 text-sky-400">
                                    <Icon className="h-5 w-5" />
                                </div>
                                <span className="rounded-full border border-slate-800 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                                    {badge}
                                </span>
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold text-white">
                                    {title}
                                </h2>
                                <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                                    {description}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2.5 pt-1">
                            <Link to={to} className="flex-1">
                                <Button className="w-full">
                                    <ShieldCheck className="h-4 w-4" />
                                    Validar
                                </Button>
                            </Link>
                            <Link to={`${to}?modo=generar`} className="flex-1">
                                <Button variant="secondary" className="w-full">
                                    <Sparkles className="h-4 w-4" />
                                    Generar
                                </Button>
                            </Link>
                        </div>
                    </Card>
                ))}
            </section>

            <Card className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-left">
                    <div>
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
                            Generación rápida para pruebas
                        </h2>
                        <p className="text-xs text-slate-400">
                            Documentos válidos generados al instante listos para
                            copiar.
                        </p>
                    </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 text-left">
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-3">
                        <div className="min-w-0">
                            <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                                Cédula aleatoria ({formatearCedula(quickCi)})
                            </span>
                            <span className="block font-mono text-base font-semibold text-white">
                                {quickCi}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                            <button
                                type="button"
                                onClick={() =>
                                    setQuickCi(generarCedulaAleatoria())
                                }
                                title="Generar otra CI"
                                className="rounded-lg border border-slate-700 bg-slate-800/80 p-1.5 text-slate-300 transition hover:border-sky-500/50 hover:text-white cursor-pointer"
                            >
                                <Dices className="h-4 w-4" />
                            </button>
                            <CopyButton text={quickCi} />
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-3">
                        <div className="min-w-0">
                            <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                                RUT aleatorio ({formatRut(quickRut)})
                            </span>
                            <span className="block font-mono text-base font-semibold text-white">
                                {quickRut}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                            <button
                                type="button"
                                onClick={() =>
                                    setQuickRut(generateRutAleatorio())
                                }
                                title="Generar otro RUT"
                                className="rounded-lg border border-slate-700 bg-slate-800/80 p-1.5 text-slate-300 transition hover:border-sky-500/50 hover:text-white cursor-pointer"
                            >
                                <Dices className="h-4 w-4" />
                            </button>
                            <CopyButton text={quickRut} />
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
}
