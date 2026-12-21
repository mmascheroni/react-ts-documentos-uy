import { useId } from "react";
import { X } from "lucide-react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    hint?: string;
    error?: string;
    onClear?: () => void;
};

export function Input({
    label,
    hint,
    error,
    onClear,
    className = "",
    id,
    value,
    ...props
}: InputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hasValue = value !== undefined && String(value).length > 0;

    return (
        <div className="w-full space-y-1.5 text-left">
            {label && (
                <label
                    htmlFor={inputId}
                    className="block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                    {label}
                </label>
            )}

            <div className="relative">
                <input
                    id={inputId}
                    value={value}
                    className={`w-full rounded-lg border bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition focus:outline-none focus:ring-2 ${
                        error
                            ? "border-rose-500/70 focus:border-rose-400 focus:ring-rose-500/30"
                            : "border-slate-700/90 focus:border-sky-400 focus:ring-sky-500/30"
                    } ${onClear && hasValue ? "pr-9" : ""} ${className}`}
                    {...props}
                />

                {onClear && hasValue && (
                    <button
                        type="button"
                        onClick={onClear}
                        aria-label="Limpiar campo"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200 cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
            </div>

            {error ? (
                <p className="text-xs text-rose-400">{error}</p>
            ) : (
                hint && <p className="text-xs text-slate-400">{hint}</p>
            )}
        </div>
    );
}
