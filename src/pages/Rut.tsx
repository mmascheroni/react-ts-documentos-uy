import { Building2 } from "lucide-react";
import { DocumentToolPage } from "../components/DocumentToolPage";
import { RutValidator } from "../components/RutValidator";
import { RutGenerator } from "../components/RutGenerator";

export default function Rut() {
    return (
        <DocumentToolPage
            title="RUT Empresarial"
            subtitle="Validá el Registro Único Tributario (DGI) o calculá RUTs aleatorios y por empresa."
            formatHint="21.508.431.001-8"
            icon={<Building2 className="h-5 w-5" />}
            validator={<RutValidator />}
            generator={<RutGenerator />}
        />
    );
}
