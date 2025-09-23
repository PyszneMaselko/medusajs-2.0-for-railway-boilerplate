import { defineRouteConfig } from "@medusajs/admin-sdk"
import { DocumentText } from "@medusajs/icons"
import { useNavigate } from "react-router";
import { Container, Textarea, Button } from "@medusajs/ui"
import Sidebar from "./components/Sidebar";
import PDFViewer from "../document/components/PDFViewer";
import MainWindow from "./components/MainWindow";
import { InferTypeOf } from "@medusajs/framework/types"
import { Document } from "../../../modules/documents/models/document"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../../lib/sdk"
import { useEffect, useState, useRef } from "react"
import PromptBox from "./components/PromptBox";

const GenerateDocPage = () => {
  const [value, setValue] = useState("");
  const [document, setDocument] = useState<InferTypeOf<typeof Document> | undefined>()
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    }
  }, [value]);


return (
  <div className="flex flex-col-reverse lg:flex-row lg:h-[90vh]">
    {/* Sekcja: content + sidebar */}
    <div className="flex flex-1 overflow-hidden">
      {/* Główna treść */}
      <div className="flex flex-col flex-1 px-4 overflow-hidden">
        {/* Główna treść + scrollowalna */}
        <div className="flex-1 overflow-auto">
          <Container className="h-full p-4">
            <MainWindow
              pdfUrl={document?.pdf_file_url || undefined}
              isLoading={isLoading}
            />
          </Container>
        </div>

        {/* Okienko promptu (dynamiczna wysokość) */}
        <div className="border-t pt-2">
          <PromptBox document={document} setIsLoadingFunc={setIsLoading} />
        </div>
      </div>

      {/* Sidebar */}
      <Sidebar setDocumentFunc={setDocument} />
    </div>
  </div>
);
}

export const config = defineRouteConfig({
  label: "Generate Doc",
  icon: DocumentText,
})

export default GenerateDocPage

export const handle = {
  breadcrumb: () => "Generate Document",
}