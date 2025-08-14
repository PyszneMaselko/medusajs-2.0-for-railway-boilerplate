import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import generateDocxBinaryString from "./generate-docx-binary-string"
import { Entities } from "../../types/global"

const generateDOCXFile = createStep(
    "generate-docx",
    async (input: Entities) => {
        const response = await generateDocxBinaryString(input)

        return new StepResponse(response)
    }
)

export default generateDOCXFile;