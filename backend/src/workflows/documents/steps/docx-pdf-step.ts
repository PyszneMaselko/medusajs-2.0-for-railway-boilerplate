import {
    createStep,
    StepResponse,
} from "@medusajs/framework/workflows-sdk"
import { promisify } from "util";

export const createPdfFromDocxStep = createStep(
    "docx-pdf-step",
    async (fileKey: string) => {
        try {
            const baseUrl = process.env.S3_FILE_URL;
            if (!baseUrl) {
                throw new Error("Brak wartości S3_FILE_URL w env");
            }

            const fileUrl = `${baseUrl}/${fileKey}`;
            console.log(`Pobieranie pliku z: ${fileUrl}`);

            const response = await fetch(fileUrl);
            if (!response.ok) {
                throw new Error(`Błąd pobierania pliku: ${response.statusText}`);
            }

            // const docxBuf = Buffer.from(await response.arrayBuffer()).toString("binary");
            const docxBuf = Buffer.from(await response.arrayBuffer())

            // libre test
            console.log('Test Libreoffice');
            const libre = require('libreoffice-convert');
            const convertAsync = promisify(libre.convert);
            // libre.convertAsync = require('util').promisify(libre.convert);

            let pdfBuf = await convertAsync(docxBuf, ".pdf", undefined);
            // libre test

            // Zwracamy wynik w formacie StepResponse
            return new StepResponse(pdfBuf);
        } catch (error) {
            console.error("Błąd pobierania pliku:", error);
            return new StepResponse(null, error);
        }
    }
);