import PDFViewer from "../../document/components/PDFViewer";
import { Text, Button } from "@medusajs/ui"
import { CommandLineSolid } from "@medusajs/icons"

interface PDFViewerProps {
    pdfUrl: string | undefined;
    isLoading: boolean;
}

const MainWindow: React.FC<PDFViewerProps> = ({ pdfUrl, isLoading }) => {

    if (pdfUrl && !isLoading) {
        return (
            <PDFViewer pdfUrl={pdfUrl} />
        )
    }
    else if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full w-full">
                <Button className="w-[30px] h-[30px]" variant="transparent" isLoading={isLoading}></Button>
            </div>
        )
    }
    else return (
        <div className="flex items-center justify-center h-full w-full">
            
            <CommandLineSolid className="mr-2" />
            <Text>Type prompt to generate new document</Text>
        </div>
    )
}

export default MainWindow