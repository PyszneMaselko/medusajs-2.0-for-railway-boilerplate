import { Document, Packer, Paragraph, TextRun } from "docx"
import { Entities } from "../../types/global"

const font: string = "Times New Roman"
const paragraphSize = 12 * 2 // word - półpunkty czcionki
const titleSize = 20 * 2 // word - półpunkty czcionki
const lineSpacing = { line: 300 }

const generateDocxBinaryString = async (input: Entities): Promise<string> => {

    const doc = new Document({
        compatibility: {
            doNotExpandShiftReturn: true,
        },
        sections: [{
            properties: {},
            children: [
              new Paragraph({
                spacing: lineSpacing,
                alignment: "center",
                children: [
                    new TextRun({
                        size: titleSize,
                        font: font,
                        bold: true,
                        text: input.title})
                ] }),
              new Paragraph({
                spacing: lineSpacing,
                alignment: "center",
                children: [
                    new TextRun({
                        size: paragraphSize,
                        font: font,
                        text: `${input.date_line}`,
                        break: 1,
                    })] }),
    
              // Parties Section
              new Paragraph({
                spacing: lineSpacing,
                alignment: "both",
                children: [
                new TextRun({
                    size: paragraphSize,
                    font: font,
                    text: `${input.parties_paragraph}`,
                    break: 1,
                })] }),    
                        // Clauses section
                        ...input.clauses.flatMap((clause) => [
                            new Paragraph({
                                alignment: "center",
                                children: [
                                    new TextRun({
                                        size: paragraphSize,
                                        font: font,
                                        bold: true,
                                        text: `${clause.signature}`,
                                        break: 1,
                                    }),
                                ],
                            }),
                
                            new Paragraph({
                                alignment: "both",
                                children: [
                                    new TextRun({
                                        size: paragraphSize,
                                        font: font,
                                        text: `${clause.paragraph_content}`,
                                        break: 1,
                                    }),
                                ],
                            }),
                        ]),

                        // Signatures Section
                        new Paragraph({ children: [new TextRun({
                            break: 2,
                        })] }),
                        ...input.signatures.map(
                            (signature) =>
                                new Paragraph({
                                    alignment: "center",
                                    children: [
                                        new TextRun({
                                            size: paragraphSize,
                                            font: font,
                                            text: `${signature.name} (${signature.date})`}),
                                    ],
                                })
                        ),
                    ],
        }],
    });

    function cleanJsonString(jsonString) {
        return jsonString.replace(/\u0000/g, ''); // Usuwa wszystkie NULL znaki
      }

    const buffer: Buffer = await Packer.toBuffer(doc);
    return buffer.toString("binary"); // Konwersja Buffer → binarny string
};

export default generateDocxBinaryString;