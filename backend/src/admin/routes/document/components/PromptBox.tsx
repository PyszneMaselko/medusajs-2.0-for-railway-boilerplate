import { Button, Text, Textarea, toast } from "@medusajs/ui"
import { XMark, ArrowPath } from "@medusajs/icons"
import { useState, useRef } from 'react';
import { InferTypeOf } from "@medusajs/framework/types"
import { Document as DocumentType } from "../../../../modules/documents/models/document"

interface PDFViewerProps {
    orderitem_id: string,
    document: InferTypeOf<typeof DocumentType> | undefined,
    orderitem_prompt_ID: string,
    orderitem_prompt: string | undefined,
    refetchFunc: Function,
    product_id: string | undefined,
    customAttributes: Record<string, unknown> | undefined,
}

const PDFViewer: React.FC<PDFViewerProps> = ({ orderitem_id, document, orderitem_prompt_ID, orderitem_prompt, refetchFunc, product_id, customAttributes }) => {

    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const textareaRef = useRef<HTMLTextAreaElement>(null);

    async function repromptAndSave(prompt: string) {

        setIsLoading(true);
        //TODO UPDATE PROMPT IN DB
        await fetch("/admin/update-orderitem-prompt", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                id: orderitem_prompt_ID,
                prompt: prompt,
            }),
        });

        //TODO REGENERATE AND UPLOAD DOCUMENT
        // if (document) {
        const documentRes = await fetch("/admin/reprompt-document", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                orderItemID: orderitem_id,
                document: document,
                orderitemPrompt: prompt,
            }),
        });
        refetchFunc(5);
        setIsLoading(false);
        setIsEditing(false)
        if (documentRes.ok) {
            toast.success("Reprompted document", {
                description: "Document was succesfully reprompted and saved to database"
            })
        }
        // } else {
        //     toast.warning("Document undefined")
        //     setIsLoading(false);
        //     setIsEditing(false)
        // }
    }

    async function recoverPrompt() {
        const recoverRes = await fetch("/admin/recover-orderitem-prompt", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                orderitem_id: orderitem_id,
                product_id: product_id,
                customAttributes: customAttributes ?? {},
            }),
        });
        if (recoverRes.ok) {
            toast.success("Recovered prompt", {
                description: "Prompt was loaded succesfully."
            })
            refetchFunc(5);
        } else {
            toast.error("Recover failed", {
                description: "Prompt was not loaded."
            })
        }
    }

    if (isEditing === false) {
        return (
            <>
                <div className="min-h-40">
                    <div className="flex flex-row items-start space-x-2 h-12">
                        <Text size="large" weight="plus" >Document's prompt</Text>
                    </div>
                    {orderitem_prompt !== undefined && (
                        <div className="cursor-pointer" onClick={() => setIsEditing(true)}>
                            <Text className="text-ui-fg-subtle">
                                {orderitem_prompt}
                            </Text>
                        </div>
                    )}
                    {orderitem_prompt === undefined && (<>
                        <Text className="text-ui-fg-error mb-2">Oops.. No prompt linked to document. Try to recover it manually.</Text>
                        <Button onClick={recoverPrompt} variant="danger">Recover Prompt <ArrowPath /></Button>
                        </>
                    )}
                </div>
            </>
        )
    } else return (
        <>
            <div className="min-h-40">
                <div className="flex justify-between w-full h-12">
                    <div className="flex flex-row items-start space-x-2">
                        <Text size="large" weight="plus">Document's prompt</Text>
                    </div>
                    <div className="flex flex-row items-start space-x-2">
                        <Button className="h-8" variant="secondary" onClick={() => {
                            setIsEditing(false)
                            setIsLoading(false)
                        }}><XMark /></Button>
                        <Button className="h-8" isLoading={isLoading} onClick={
                            () => repromptAndSave(textareaRef.current?.value || "-")}>Reprompt & Save</Button>
                    </div>
                </div>
                <Textarea ref={textareaRef} defaultValue={orderitem_prompt} />
            </div>
        </>
    );
}

export default PDFViewer