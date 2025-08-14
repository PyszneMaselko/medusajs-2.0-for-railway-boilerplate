import { Button, FocusModal, Heading, Input, Label, Text, toast, Textarea } from "@medusajs/ui"
import { CheckCircle, User } from "@medusajs/icons"
import { useState, useRef } from "react"
import { InferTypeOf } from "@medusajs/framework/types"
import { Document as DocumentType } from "../../../../modules/documents/models/document"
import { useEffect } from "react"


interface FileUploadDrawerProps {
  buttonText: string,
  document: InferTypeOf<typeof DocumentType> | undefined
  email: string,
  refetchFunc: Function,
}

export default function SendBox({ buttonText, document, email, refetchFunc }: FileUploadDrawerProps) {

  const [isEditing, setIsEditing] = useState(false)
  const [customParagraph, setCustomParagraph] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [isEditing])

  async function sendDocument() {
    try {

      const customLines = customParagraph
        .split(/\r?\n/) // dzieli także na systemach Windows (CRLF)
        .map((line) => line.trimEnd()); // tylko usuwamy spacje z końca, nie z początku

      if (document) {
        const res = await fetch("/admin/send-document", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            document: document,
            email: email,
            customLines: customLines,
          })
        });
        if (res.ok) {
          toast.success("Email sent succesfully", {
            description: `Email was sent to: ${email}`
          })
          setDocumentStatusSent();
        }
        if (!res.ok) {
          toast.error("Error", {
            description: res.statusText
          })
        };
      } else {
        //If not document
      }

      // const data = await res.json();
    } catch (error) {
      console.error("Error:", error);
    }
    refetchFunc(5)
  }

  async function setDocumentStatusSent() {
    try {
      if (document) {
        const res = await fetch("/admin/document/sent", {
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

  function autoResizeTextarea() {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto" // reset height
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }

  return (
    <FocusModal>
      <FocusModal.Trigger asChild>
        <Button>{buttonText} <CheckCircle className="text-ui-fg-subtle" /></Button>
      </FocusModal.Trigger>
      <FocusModal.Content>
        <FocusModal.Header>
          <Button onClick={() => sendDocument()}>Send</Button>
        </FocusModal.Header>
        <FocusModal.Body className="flex flex-col items-center py-16">
          <div className="flex w-full max-w-2xl flex-col gap-y-8">
            <div className="flex flex-col gap-y-1">
              <Heading>Send e-mail with document attached</Heading>

              <div className="flex items-center mt-4 space-x-2">
                <Text className="text-ui-fg-base">From: </Text>
                <Text className="text-ui-fg-subtle">
                  admin@umowy.law
                </Text>
              </div>

              <div className="flex items-center space-x-2">
                <Text className="text-ui-fg-base">To: </Text>
                <Text className="text-ui-fg-subtle">
                  {email}
                </Text>
              </div>

              <div className="flex items-center mt-4 space-x-2">
                <Text className="text-ui-fg-base">Temat: </Text>
                <Text className="text-ui-fg-subtle">
                  Twój dokument jest gotowy.
                </Text>
              </div>


              <div className="flex flex-col mt-2">
                <Text className="text-ui-fg-subtle">
                  Dzień dobry,
                  <br /><br />
                  W załączniku przesyłamy dokument, który został przez Państwa zakupiony.
                </Text>

                {!isEditing && !customParagraph && (
                  <div className="cursor-pointer my-4" onClick={() => setIsEditing(true)}>
                    <Text className="text-ui-fg-interactive">
                      Dodaj akapit
                    </Text>
                  </div>
                )}

                {isEditing && (
                  <Textarea
                    ref={textareaRef}
                    autoFocus
                    className="my-4 max-h-96 overflow-y-auto"
                    onBlur={(e) => {
                      setCustomParagraph(e.target.value)
                      setIsEditing(false)
                    }}
                    defaultValue={customParagraph}
                    onInput={autoResizeTextarea}
                  />
                )}

                {!isEditing && customParagraph && (
                  <div className="cursor-pointer my-4" onClick={() => setIsEditing(true)}>
                    <Text className="text-ui-fg-subtle hover:text-ui-fg-interactive whitespace-pre-line">
                      {customParagraph}
                    </Text>
                  </div>
                )}

                <Text className="text-ui-fg-subtle">
                  Jeśli zamówienie obejmowało kilka dokumentów, każdy z nich zostanie przesłany w osobnej wiadomości e-mail.
                  <br /><br />
                  W razie pytań lub wątpliwości – jesteśmy do dyspozycji.
                  <br /><br />
                  Z wyrazami szacunku,<br />
                  [Twoje imię / nazwa firmy]<br />
                  [Telefon / e-mail]<br />
                  umowy.law
                </Text>
              </div>
            </div>
          </div>
        </FocusModal.Body>
      </FocusModal.Content>
    </FocusModal>
  )
}