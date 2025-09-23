import { Textarea, Button, toast } from "@medusajs/ui"
import { useState, useRef } from "react"
import { InferTypeOf } from "@medusajs/framework/types"
import { Document as DocumentType } from "../../../../modules/documents/models/document"
import { useQueryClient } from '@tanstack/react-query';
import { PromptDrawer } from "./PromptDrawer"

interface PromptBoxProps {
    document: InferTypeOf<typeof DocumentType> | undefined,
    setIsLoadingFunc: Function,
}

const PromptBox: React.FC<PromptBoxProps> = ({ document, setIsLoadingFunc }) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [value, setValue] = useState("");

    const queryClient = useQueryClient();

    const handleRefetch = () => {
        queryClient.invalidateQueries({
            queryKey: ['documents'],
        });
    }

    async function generateFile(prompt: string) {
        setIsLoadingFunc(true)
        if (document) {
            toast.info("Updating existing document")
            const repromptResult = await fetch("/admin/reprompt-document", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    document: document,
                    orderitemPrompt: prompt,
                }),
            });
            if (repromptResult.ok) {
                toast.success("Updated!")
            }
        } else if (!document) {
            toast.loading("Generating")
            const uploadResult = await fetch("/admin/create-temp-document", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    documentPrompt: prompt,
                }),
            });
            if (uploadResult.ok) {
                toast.success("Generated!")
            }
        }
        setIsLoadingFunc(false);
        handleRefetch();
    }

    return (
        <div className="min-h-20 max-h-50 w-full py-4 border-t bottom-0 z-10">
            <div className="flex items-center h-full gap-2">
                <Textarea
                    ref={textareaRef}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    rows={1}
                    placeholder="Wpisz prompt..."
                    className="flex-1 rounded-xl px-4 py-2 resize-none border shadow-inner max-h-50"
                />
                <div className="flex flex-col gap-2 y-full">
                    <PromptDrawer>
                        <PromptDrawer.Trigger />
                        <PromptDrawer.Content />
                    </PromptDrawer>
                    <Button
                        className="max-h-10 px-4 rounded-lg w-full"
                        onClick={() => generateFile(value)}
                    >
                        Send
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default PromptBox