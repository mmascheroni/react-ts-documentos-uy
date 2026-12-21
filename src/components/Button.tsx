type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "success" | "danger" | "ghost";
    size?: "sm" | "md";
};

export function Button({
    variant = "primary",
    size = "md",
    type = "button",
    className = "",
    ...props
}: ButtonProps) {
    const base =
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

    const sizes = {
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2.5 text-sm",
    };

    const variants = {
        primary:
            "bg-sky-600 text-white hover:bg-sky-500 shadow-sm shadow-sky-950/50",
        secondary:
            "bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-700 hover:border-slate-600",
        success:
            "bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm shadow-emerald-950/50",
        danger: "bg-rose-600 text-white hover:bg-rose-500",
        ghost: "text-slate-300 hover:text-white hover:bg-slate-800/70",
    };

    return (
        <button
            type={type}
            className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
            {...props}
        />
    );
}
