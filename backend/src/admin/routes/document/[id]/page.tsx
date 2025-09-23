import { Container, Button, Text, } from "@medusajs/ui"
import { ArrowDownTray, ArrowUturnLeft } from "@medusajs/icons"
import { useParams } from "react-router-dom"
import {
  Link,
} from "react-router-dom"
import { useEffect, useState } from "react"
import PDFViewer from "../components/PDFViewer"
import FileUploadDrawer from "../components/FileUploadDrawer"
import StatusBadge from "../components/StatusBadge"
import PromptBox from "../components/PromptBox"
import { ConfirmButton } from "../components/ConfirmButton"
import { useLocation, UIMatch, useLoaderData } from "react-router-dom";
import { OrderWithDocument } from "../../../../types/global"
import { useQueryClient } from "@tanstack/react-query";

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const DocumentPage = () => {
  const { id } = useParams();
  const location = useLocation();
  // const orderItemProp = location.state?.row as OrderWithDocument || {};
  const orderID = location.state?.orderData.id as string;

  const orderMetadata = location.state?.metadata as Record<string, string>
  const clientEmail = location.state?.email as string

  // console.log("OrderID: ", orderID)
  // console.log("orderMetadata: ", orderMetadata)

  const [isLoading, setIsLoading] = useState(false);
  const [orderItem, setOrderItem] = useState<OrderWithDocument | undefined>();

  const queryClient = useQueryClient();
  queryClient.invalidateQueries({
    queryKey: ["orderData", orderID],
  });

  let item: OrderWithDocument | null = null;

  useEffect(() => {
    async function fetchOrderItem() {
      setIsLoading(true);
      const response = await fetch(`/admin/order-documents/${id}`);
      const data = await response.json() as OrderWithDocument[];

      const [orderWithDocument] = data;
      item = orderWithDocument;
      setOrderItem(orderWithDocument);
      setIsLoading(false);
    }
    fetchOrderItem();
  }, [])

  async function refetchOrderItem(maxRetries: number,) {
    let retries = 0;
    let item: OrderWithDocument | null = null;

    setIsLoading(true);
    while (retries < maxRetries) {
      const response = await fetch(`/admin/order-documents/${id}`);
      const data = await response.json() as OrderWithDocument[];

      const [orderWithDocument] = data;

      if (JSON.stringify(orderWithDocument) !== JSON.stringify(orderItem)) {
        item = orderWithDocument;
        setOrderItem(orderWithDocument);
        setIsLoading(false);
        break;
      }

      retries++;
      await new Promise((r) => setTimeout(r, 2000));
    }
  }

  if (!orderItem) {
    return <>
      <Text>Fetch Failed</Text>
    </>
  } else return (
    <>
      <div className="flex flex-col-reverse space-y-4 lg:flex-row lg:space-x-4 lg:space-y-0 lg:h-[90vh]">
        <Container className="w-full h-[80vh] lg:w-[60%] lg:h-full">
          <div className="h-full">
            <PDFViewer pdfUrl={orderItem.document?.pdf_file_url || "none"} />
          </div>
        </Container>

        <Container className="flex flex-col w-full lg:items-start lg:w-[40%] lg:h-full">
          <div className="w-full space-y-4">

            <div className={`flex flex-row justify-between items-center overflow-x-auto w-100%`}>
              <div>
                <StatusBadge status={orderItem.document?.status || "-"} />
              </div>
              <div className="flex justify-end space-x-2 ">
                <Link to={orderItem.document?.docx_file_url || ""}>
                  <Button variant="secondary">.docx<ArrowDownTray /></Button>
                </Link>
                <Link to={orderItem.document?.pdf_file_url || ""}>
                  <Button variant="secondary">.pdf<ArrowDownTray /></Button>
                </Link>
                <FileUploadDrawer orderItemID={orderItem.id} refetchFunc={refetchOrderItem} />
                <ConfirmButton
                  document={orderItem.document ? orderItem.document : undefined}
                  email={clientEmail}
                  refetchFunc={refetchOrderItem} />
              </div>
            </div>
            <div className="m-auto text-left border-ui-border-base w-full border-t">
              <Text size="xlarge" weight="plus" className="pt-3">
                Formularz
              </Text>

              {Object.entries(orderMetadata).map(([key, value]) => (
                <ul className="list-none pt-3" key={key}>
                  <Text weight="plus" size="base">{capitalize(key)}</Text>
                  <Text className="pl-2 text-ui-fg-subtle">{value}</Text>
                </ul>))}

              <div>

              </div>
            </div>
          </div>
        </Container>
      </div>
      <div className="mt-2">
        <Container>
          <PromptBox
            orderitem_id={orderItem.id}
            document={orderItem.document}
            orderitem_prompt_ID={orderItem.orderitem_prompt?.id || ""}
            orderitem_prompt={orderItem.orderitem_prompt?.prompt || undefined}
            refetchFunc={refetchOrderItem}
            product_id={orderItem.product_id ? orderItem.product_id : undefined}
            customAttributes={orderItem.metadata ? orderItem.metadata : undefined}
          />
        </Container>
      </div>
    </>
  )
}


export default DocumentPage

export const handle = {
  breadcrumb: () => {
    const location = useLocation();
    const orderID = location.state?.orderData.id as string;
    return <>
    <Button asChild size="small" variant="transparent" className="text-ui-fg-muted hover:text-ui-fg-base">
      <Link to={`/orders/${orderID}`}>
        <ArrowUturnLeft className="mr-1" /> Order #{location.state?.orderData.display_id}
      </Link>
    </Button>
  </>}
}