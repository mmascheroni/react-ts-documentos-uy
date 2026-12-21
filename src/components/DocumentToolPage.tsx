import type { ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { ShieldCheck, Sparkles } from "lucide-react";
import { Card } from "./Card";
import { Tabs } from "./Tabs";

type Mode = "validar" | "generar";

const TOOL_TABS = [
    {
        value: "validar" as const,
        label: "Validar",
        icon: <ShieldCheck className="h-4 w-4" />,
    },
    {
        value: "generar" as const,
        label: "Generar",
        icon: <Sparkles className="h-4 w-4" />,
    },
];

type DocumentToolPageProps = {
    title: string;
    subtitle: string;
    formatHint: string;
    icon: ReactNode;
    validator: ReactNode;
    generator: ReactNode;
};

export function DocumentToolPage({
    title,
    subtitle,
    formatHint,
    icon,
    validator,
    generator,
}: DocumentToolPageProps) {
    const [searchParams, setSearchParams] = useSearchParams();
    const mode: Mode =
        searchParams.get("modo") === "generar" ? "generar" : "validar";

    function handleModeChange(next: Mode) {
        setSearchParams(next === "generar" ? { modo: "generar" } : {}, {
            replace: true,
        });
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5 text-left">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/15 text-sky-400">
                        {icon}
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h1 className="text-2xl font-bold tracking-tight text-white">
                                {title}
                            </h1>
                            <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-xs text-slate-300">
                                {formatHint}
                            </span>
                        </div>
                        <p className="mt-1 text-sm text-slate-400">
                            {subtitle}
                        </p>
                    </div>
                </div>

                <Tabs
                    options={TOOL_TABS}
                    value={mode}
                    onChange={handleModeChange}
                    className="self-start sm:self-auto"
                />
            </div>

            <Card>{mode === "validar" ? validator : generator}</Card>
        </div>
    );
}
