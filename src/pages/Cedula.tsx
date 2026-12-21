import { IdCard } from "lucide-react";
import { DocumentToolPage } from "../components/DocumentToolPage";
import { CedulaValidator } from "../components/CedulaValidator";
import { CedulaGenerator } from "../components/CedulaGenerator";

export default function Cedula() {
    return (
        <DocumentToolPage
            title="Cédula de Identidad"
            subtitle="Validá el dígito verificador o generá números de cédula uruguaya válidos."
            formatHint="1.234.567-8"
            icon={<IdCard className="h-5 w-5" />}
            validator={<CedulaValidator />}
            generator={<CedulaGenerator />}
        />
    );
}
