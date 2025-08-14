import { CheckCircle } from "@medusajs/icons"
import { Button } from "@medusajs/ui"
import SendBox from "../components/SendBox"
import { useState } from "react"
import { InferTypeOf } from "@medusajs/framework/types"
import { Document as DocumentType } from "../../../../modules/documents/models/document"

interface ConfirmButtonProps {
    document: InferTypeOf<typeof DocumentType> | undefined
    email: string,
    refetchFunc: Function,
}

export function ConfirmButton({ document, email, refetchFunc }: ConfirmButtonProps) {
    const [menuOpen, setMenuOpen] = useState(false);

    async function confirmDocument() {
        try {
            if(document){
            const res = await fetch("/admin/document/confirm", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: document.id,
                })
            });

            if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        } else {
            //If not document
        }

            // const data = await res.json();
        } catch (error) {
            console.error("Error:", error);
        }
        refetchFunc(5)
    }

    if (document?.status === "Confirmed") {
        return (
            <SendBox
                buttonText="Send"
                document={document}
                email={email}
                refetchFunc={refetchFunc}
            />
        )
    } else if(document?.status === "Sent") {
        return (<></>)
    } else return (
        <Button className="gap-x-2" onClick={confirmDocument}>
            Confirm
        <CheckCircle className="text-ui-fg-subtle" />
      </Button>
    )
}