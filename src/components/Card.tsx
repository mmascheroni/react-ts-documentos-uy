import type { ReactNode } from "react";

type CardProps = {
    children: ReactNode;
    className?: string;
};

export function Card({ children, className = "" }: CardProps) {
    return (
        <div
            className={`rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-sm p-5 sm:p-6 text-slate-100 shadow-lg shadow-black/20 ${className}`}
        >
            {children}
        </div>
    );
}
