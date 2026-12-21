import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyButtonProps = {
    text: string;
    label?: string;
    className?: string;
};

export function CopyButton({
    text,
    label = "Copiar",
    className = "",
}: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        if (!text) return;
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    }

    return (
        <button
            type="button"
            onClick={handleCopy}
            title={`Copiar ${text}`}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                copied
                    ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                    : "border-slate-700 bg-slate-800/80 text-slate-200 hover:border-sky-500/50 hover:bg-slate-700/80 hover:text-white"
            } ${className}`}
        >
            {copied ? (
                <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copiado</span>
                </>
            ) : (
                <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                    <span>{label}</span>
                </>
            )}
        </button>
    );
}
