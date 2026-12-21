import { useState } from "react";
import { Search } from "lucide-react";
import {
    formatearCedula,
    validarCedula,
    type CedulaValidationResult,
} from "../services/ci";

import { Input } from "./Input";
import { Button } from "./Button";
import { DocumentFormats, ResultBox } from "./ResultBox";

export function CedulaValidator() {
    const [input, setInput] = useState("");
    const [result, setResult] = useState<CedulaValidationResult | null>(null);

    function handleValidate(e: React.FormEvent) {
        e.preventDefault();
        if (!input.trim()) return;
        setResult(validarCedula(input));
    }

    function handleClear() {
        setInput("");
        setResult(null);
    }

    const hasBreakdown = result && result.digitoCalculado !== -1;
    const correctedCi = hasBreakdown
        ? `${result.numero}${result.digitoCalculado}`
        : "";

    return (
        <div className="space-y-5">
            <form
                onSubmit={handleValidate}
                className="flex flex-col gap-3 sm:flex-row sm:items-start"
            >
                <div className="flex-1">
                    <Input
                        label="Cédula de Identidad"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onClear={handleClear}
                        inputMode="numeric"
                        placeholder="Ej: 1.234.567-8 o 12345678"
                        hint="Acepta 7 u 8 dígitos, con o sin puntos y guion."
                    />
                </div>

                <Button
                    type="submit"
                    disabled={!input.trim()}
                    className="sm:mt-6 shrink-0"
                >
                    <Search className="h-4 w-4" />
                    Validar CI
                </Button>
            </form>

            {result && (
                <ResultBox
                    type={result.isValid ? "success" : "error"}
                    title={result.isValid ? "Cédula válida" : "Cédula inválida"}
                >
                    <p className="text-slate-200">{result.message}</p>

                    {hasBreakdown && (
                        <>
                            <div className="grid grid-cols-3 gap-2.5 pt-1">
                                <div className="rounded-lg border border-white/10 bg-slate-950/50 p-2.5">
                                    <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                                        Número base
                                    </span>
                                    <span className="font-mono text-sm font-semibold text-white">
                                        {result.numero}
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
                                raw={
                                    result.isValid ? result.cedula : correctedCi
                                }
                                formatted={formatearCedula(
                                    result.isValid
                                        ? result.cedula
                                        : correctedCi,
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
