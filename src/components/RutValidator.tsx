import { useState } from "react";
import { Search } from "lucide-react";
import {
    formatRut,
    validateRut,
    type RutValidationResult,
} from "../services/rut";

import { Input } from "./Input";
import { Button } from "./Button";
import { DocumentFormats, ResultBox } from "./ResultBox";

export function RutValidator() {
    const [input, setInput] = useState("");
    const [result, setResult] = useState<RutValidationResult | null>(null);

    function handleValidate(e: React.FormEvent) {
        e.preventDefault();
        if (!input.trim()) return;
        setResult(validateRut(input));
    }

    function handleClear() {
        setInput("");
        setResult(null);
    }

    const hasBreakdown = result && result.digitoCalculado !== -1;
    const correctedRut = hasBreakdown
        ? `${result.empresa}${result.sucursal}${result.digitoCalculado}`
        : "";

    return (
        <div className="space-y-5">
            <form
                onSubmit={handleValidate}
                className="flex flex-col gap-3 sm:flex-row sm:items-start"
            >
                <div className="flex-1">
                    <Input
                        label="Número de RUT"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onClear={handleClear}
                        inputMode="numeric"
                        placeholder="Ej: 21.508.431.001-8 o 215084310018"
                        hint="12 dígitos (empresa + sucursal + verificador). Acepta puntos y guion."
                    />
                </div>

                <Button
                    type="submit"
                    disabled={!input.trim()}
                    className="sm:mt-6 shrink-0"
                >
                    <Search className="h-4 w-4" />
                    Validar RUT
                </Button>
            </form>

            {result && (
                <ResultBox
                    type={result.isValid ? "success" : "error"}
                    title={result.isValid ? "RUT válido" : "RUT inválido"}
                >
                    <p className="text-slate-200">{result.message}</p>

                    {hasBreakdown && (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                                <div className="rounded-lg border border-white/10 bg-slate-950/50 p-2.5">
                                    <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                                        Empresa
                                    </span>
                                    <span className="font-mono text-sm font-semibold text-white">
                                        {result.empresa}
                                    </span>
                                </div>
                                <div className="rounded-lg border border-white/10 bg-slate-950/50 p-2.5">
                                    <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                                        Sucursal
                                    </span>
                                    <span className="font-mono text-sm font-semibold text-white">
                                        {result.sucursal}
                                    </span>
                                </div>
                                <div className="rounded-lg border border-white/10 bg-slate-950/50 p-2.5">
                                    <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                                        DV ingresado
                                    </span>
                                    <span
                                        className={`font-mono text-sm font-semibold ${
                                            result.isValid
                                                ? "text-emerald-300"
                                                : "text-rose-300"
                                        }`}
                                    >
                                        {result.digitoIngresado}
                                    </span>
                                </div>
                                <div className="rounded-lg border border-white/10 bg-slate-950/50 p-2.5">
                                    <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                                        DV esperado
                                    </span>
                                    <span className="font-mono text-sm font-semibold text-emerald-300">
                                        {result.digitoCalculado}
                                    </span>
                                </div>
                            </div>

                            <DocumentFormats
                                raw={result.isValid ? result.rut : correctedRut}
                                formatted={formatRut(
                                    result.isValid ? result.rut : correctedRut,
                                )}
                                label={
                                    result.isValid
                                        ? "Documento validado"
                                        : "Sugerencia con dígito verificador correcto"
                                }
                            />
                        </>
                    )}
                </ResultBox>
            )}
        </div>
    );
}
