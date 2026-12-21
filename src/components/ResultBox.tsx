import type { ReactNode } from "react";
import { CheckCircle2, Info, XCircle } from "lucide-react";
import { CopyButton } from "./CopyButton";

type ResultBoxProps = {
    type?: "success" | "error" | "info";
    title?: string;
    children: ReactNode;
};

export function ResultBox({
    type = "info",
    title,
    children,
}: ResultBoxProps) {
    const styles = {
        success: "border-emerald-500/35 bg-emerald-500/10 text-emerald-100",
        error: "border-rose-500/35 bg-rose-500/10 text-rose-100",
        info: "border-sky-500/35 bg-sky-500/10 text-sky-100",
    };

    const icons = {
        success: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />,
        error: <XCircle className="h-5 w-5 shrink-0 text-rose-400" />,
        info: <Info className="h-5 w-5 shrink-0 text-sky-400" />,
    };

    return (
        <div className={`rounded-xl border p-4 sm:p-5 text-left ${styles[type]}`}>
            {title && (
                <div className="mb-3 flex items-center gap-2.5">
                    {icons[type]}
                    <h3 className="text-base font-semibold tracking-tight">
                        {title}
                    </h3>
                </div>
            )}
            <div className="space-y-3 text-sm">{children}</div>
        </div>
    );
}

type DocumentFormatsProps = {
    raw: string;
    formatted: string;
    label?: string;
    history?: { raw: string; formatted: string }[];
};

export function DocumentFormats({
    raw,
    formatted,
    label,
    history,
}: DocumentFormatsProps) {
    const previous = history?.filter((item) => item.raw !== raw) ?? [];

    return (
        <div className="space-y-3 text-left">
            {label && (
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    {label}
                </p>
            )}
            <div className="grid gap-2.5 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2.5">
                    <div className="min-w-0">
                        <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                            Con formato
                        </span>
                        <span className="block truncate font-mono text-base font-semibold text-white">
                            {formatted}
                        </span>
                    </div>
                    <CopyButton text={formatted} />
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2.5">
                    <div className="min-w-0">
                        <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                            Solo dígitos
                        </span>
                        <span className="block truncate font-mono text-base font-semibold text-sky-300">
                            {raw}
                        </span>
                    </div>
                    <CopyButton text={raw} />
                </div>
            </div>

            {previous.length > 0 && (
                <div className="pt-2 border-t border-slate-800/80 space-y-2">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        Generados anteriormente
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {previous.map((item) => (
                            <div
                                key={item.raw}
                                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 pl-2.5 pr-1.5 py-1 text-xs font-mono text-slate-300"
                            >
                                <span>{item.formatted}</span>
                                <CopyButton
                                    text={item.raw}
                                    label="Dígitos"
                                    className="px-2 py-0.5 text-[11px]"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
