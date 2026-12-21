import type { ReactNode } from "react";

export type TabOption<T extends string> = {
    value: T;
    label: string;
    icon?: ReactNode;
};

type TabsProps<T extends string> = {
    options: TabOption<T>[];
    value: T;
    onChange: (value: T) => void;
    className?: string;
};

export function Tabs<T extends string>({
    options,
    value,
    onChange,
    className = "",
}: TabsProps<T>) {
    return (
        <div
            role="tablist"
            className={`inline-flex rounded-xl border border-slate-800 bg-slate-950/80 p-1 ${className}`}
        >
            {options.map((opt) => {
                const active = opt.value === value;
                return (
                    <button
                        key={opt.value}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(opt.value)}
                        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                            active
                                ? "bg-sky-600 text-white shadow-sm"
                                : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                        }`}
                    >
                        {opt.icon}
                        {opt.label}
                    </button>
                );
            })}
        </div>
    );
}
