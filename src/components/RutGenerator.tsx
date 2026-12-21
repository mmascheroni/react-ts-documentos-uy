import { useState } from "react";
import { Calculator, Dices } from "lucide-react";
import {
    cleanRut,
    formatRut,
    generateRut,
    generateRutAleatorio,
} from "../services/rut";

import { Input } from "./Input";
import { Button } from "./Button";
import { Tabs } from "./Tabs";
import { DocumentFormats } from "./ResultBox";

const MODE_OPTIONS = [
    {
        value: "random" as const,
        label: "Aleatorio",
        icon: <Dices className="h-4 w-4" />,
    },
    {
        value: "manual" as const,
        label: "Calcular DV",
        icon: <Calculator className="h-4 w-4" />,
    },
];

export function RutGenerator() {
    const [mode, setMode] = useState<"random" | "manual">("random");
    const [empresa, setEmpresa] = useState("");
    const [sucursal, setSucursal] = useState("001");
    const [errors, setErrors] = useState<{
        empresa?: string;
        sucursal?: string;
    }>({});
    const [rut, setRut] = useState("");
    const [history, setHistory] = useState<
        { raw: string; formatted: string }[]
    >([]);

    function pushResult(value: string) {
        setRut(value);
        setHistory((prev) =>
            [
                { raw: value, formatted: formatRut(value) },
                ...prev.filter((item) => item.raw !== value),
            ].slice(0, 5),
        );
    }

    function handleRandom() {
        setErrors({});
        pushResult(generateRutAleatorio());
    }

    function handleManual(e: React.FormEvent) {
        e.preventDefault();
        const empLimpia = cleanRut(empresa);
        const sucLimpia = cleanRut(sucursal);
        const nextErrors: { empresa?: string; sucursal?: string } = {};

        if (empLimpia.length === 0 || empLimpia.length > 8) {
            nextErrors.empresa = "Ingresá entre 1 y 8 dígitos para la empresa.";
        }
        if (sucLimpia.length === 0 || sucLimpia.length > 3) {
            nextErrors.sucursal =
                "Ingresá entre 1 y 3 dígitos para la sucursal.";
        }

        if (nextErrors.empresa || nextErrors.sucursal) {
            setErrors(nextErrors);
            return;
        }

        setErrors({});
        pushResult(
            generateRut(
                empLimpia.padStart(8, "0"),
                sucLimpia.padStart(3, "0"),
            ),
        );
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
                        {rut ? "Generar otro RUT" : "Generar RUT aleatorio"}
                    </Button>
                    <span className="text-xs text-slate-400">
                        Genera un RUT válido de 12 dígitos listo para pruebas.
                    </span>
                </div>
            ) : (
                <form onSubmit={handleManual} className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Input
                            label="Empresa (hasta 8 dígitos)"
                            value={empresa}
                            onChange={(e) => {
                                setEmpresa(e.target.value);
                                if (errors.empresa)
                                    setErrors((prev) => ({
                                        ...prev,
                                        empresa: undefined,
                                    }));
                            }}
                            onClear={() => setEmpresa("")}
                            inputMode="numeric"
                            maxLength={8}
                            placeholder="Ej: 21508431"
                            hint="Se completa con ceros a la izquierda si tiene menos de 8."
                            error={errors.empresa}
                        />

                        <Input
                            label="Sucursal (hasta 3 dígitos)"
                            value={sucursal}
                            onChange={(e) => {
                                setSucursal(e.target.value);
                                if (errors.sucursal)
                                    setErrors((prev) => ({
                                        ...prev,
                                        sucursal: undefined,
                                    }));
                            }}
                            onClear={() => setSucursal("")}
                            inputMode="numeric"
                            maxLength={3}
                            placeholder="001"
                            hint="Por defecto 001 (casa central)."
                            error={errors.sucursal}
                        />
                    </div>

                    <Button
                        type="submit"
                        variant="success"
                        disabled={!empresa.trim() || !sucursal.trim()}
                    >
                        <Calculator className="h-4 w-4" />
                        Calcular RUT completo
                    </Button>
                </form>
            )}

            {rut && (
                <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                    <DocumentFormats
                        raw={rut}
                        formatted={formatRut(rut)}
                        label="RUT generado"
                        history={history}
                    />
                </div>
            )}
        </div>
    );
}
