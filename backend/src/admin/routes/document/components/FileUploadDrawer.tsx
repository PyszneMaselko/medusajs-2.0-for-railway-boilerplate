import { Button, Drawer, Text, toast } from "@medusajs/ui"
import useFileUploadBox from "./FileUploadBox"
import { useState } from 'react';

interface FileUploadDrawerProps {
  orderItemID: string,
  refetchFunc: Function,
}

export default function FileUploadDrawer({ orderItemID, refetchFunc }: FileUploadDrawerProps) {

  const [isLoading, setIsLoading] = useState(false);
  const { fileBlob, dropFieldRender } = useFileUploadBox();
  const [drawerOpen, setDrawerOpen] = useState(false);

  function blobToBinaryString(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const arrayBuffer = reader.result as ArrayBuffer;
        const binaryString = Array.from(new Uint8Array(arrayBuffer))
          .map(byte => String.fromCharCode(byte))
          .join('');
        resolve(binaryString);
      };
      reader.onerror = reject;
      reader.readAsArrayBuffer(blob);
    });
  }

  async function uploadFile() {

    setIsLoading(true);

    if (fileBlob) {
      setIsLoading(true);
      const binaryString = await blobToBinaryString(fileBlob);

      const uploadResult = await fetch("/admin/upload-docx", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          docxFileContentBinary: binaryString,
          orderItemID: orderItemID,
        }),
      });
      await refetchFunc(10);
      setIsLoading(false);
      setDrawerOpen(false);
      if (uploadResult.ok) {
        toast.success("Uploaded document", {
          description: "Document was succesfully uploaded to database"
        })
      }
    }
  }


  return (
    <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
      <Drawer.Trigger asChild>
        <Button>Upload new</Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Upload new</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body className="p-4">
          <Text>Drop here .docx file to replace document.</Text>
          {dropFieldRender}
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close asChild>
            <Button variant="secondary">Cancel</Button>
          </Drawer.Close>
          <Button isLoading={isLoading} onClick={uploadFile}>Upload</Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  )
}