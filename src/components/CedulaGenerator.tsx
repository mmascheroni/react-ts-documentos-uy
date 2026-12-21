import { useState } from "react";
import { Calculator, Dices } from "lucide-react";
import {
    formatearCedula,
    generarCedula,
    generarCedulaAleatoria,
    limpiarCedula,
} from "../services/ci";

import { Button } from "./Button";
import { Input } from "./Input";
import { Tabs } from "./Tabs";
import { DocumentFormats } from "./ResultBox";

const MODE_OPTIONS = [
    {
        value: "random" as const,
        label: "Aleatoria",
        icon: <Dices className="h-4 w-4" />,
    },
    {
        value: "manual" as const,
        label: "Calcular DV",
        icon: <Calculator className="h-4 w-4" />,
    },
];

export function CedulaGenerator() {
    const [mode, setMode] = useState<"random" | "manual">("random");
    const [baseNumero, setBaseNumero] = useState("");
    const [error, setError] = useState("");
    const [cedula, setCedula] = useState("");
    const [history, setHistory] = useState<
        { raw: string; formatted: string }[]
    >([]);

    function pushResult(value: string) {
        setCedula(value);
        setHistory((prev) =>
            [
                { raw: value, formatted: formatearCedula(value) },
                ...prev.filter((item) => item.raw !== value),
            ].slice(0, 5),
        );
    }

    function handleRandom() {
        setError("");
        pushResult(generarCedulaAleatoria());
    }

    function handleManual(e: React.FormEvent) {
        e.preventDefault();
        const limpio = limpiarCedula(baseNumero);
        if (limpio.length === 0 || limpio.length > 7) {
            setError("Ingresá entre 1 y 7 dígitos base (sin el verificador).");
            return;
        }
        setError("");
        pushResult(generarCedula(limpio.padStart(7, "0")));
    }

    return (
        <div className="space-y-5 text-left">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <Tabs options={MODE_OPTIONS} value={mode} onChange={setMode} />
            </div>

            {mode === "random" ? (
                <div className="flex flex-wrap items-center gap-3">
                    <Button onClick={handleRandom} variant="success">
                        <Dices className="h-4 w-4" />
                        {cedula ? "Generar otra cédula" : "Generar cédula aleatoria"}
                    </Button>
                    <span className="text-xs text-slate-400">
                        Genera una CI válida lista para pruebas.
                    </span>
                </div>
            ) : (
                <form
                    onSubmit={handleManual}
                    className="flex flex-col gap-3 sm:flex-row sm:items-start"
                >
                    <div className="flex-1">
                        <Input
                            label="Número base (sin dígito verificador)"
                            value={baseNumero}
                            onChange={(e) => {
                                setBaseNumero(e.target.value);
                                if (error) setError("");
                            }}
                            onClear={() => {
                                setBaseNumero("");
                                setError("");
                            }}
                            inputMode="numeric"
                            maxLength={9}
                            placeholder="Ej: 1234567"
                            hint="Si ingresás menos de 7 dígitos, se completa con ceros a la izquierda."
                            error={error}
                        />
                    </div>
                    <Button
                        type="submit"
                        variant="success"
                        disabled={!baseNumero.trim()}
                        className="sm:mt-6 shrink-0"
                    >
                        <Calculator className="h-4 w-4" />
                        Calcular CI completa
                    </Button>
                </form>
            )}

            {cedula && (
                <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                    <DocumentFormats
                        raw={cedula}
                        formatted={formatearCedula(cedula)}
                        label="Cédula generada"
                        history={history}
                    />
                </div>
            )}
        </div>
    );
}
