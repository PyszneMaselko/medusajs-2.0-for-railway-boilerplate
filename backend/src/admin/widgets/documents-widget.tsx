import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { useNavigate } from "react-router-dom";
import { Table, clx } from "@medusajs/ui"
import { Container, Heading, Text } from "@medusajs/ui"
import { ActionsButton } from "./components/ActionsButton"
import { StatusBadge as CustomBadge } from "./components/StatusBadge"
import { OrderWithDocument } from "../../types/global"
import { useQuery, QueryClientProvider } from "@tanstack/react-query"
import { sdk } from "../lib/sdk"
import {
  DetailWidgetProps,
  AdminOrder,
} from "@medusajs/framework/types"
import {
  createDataTableColumnHelper,
  DataTable,
  DataTablePaginationState,
  useDataTable,
} from "@medusajs/ui"

const ProductWidget = ({
  data: orderData,
}: DetailWidgetProps<AdminOrder>) => {

  const { data: queryResult, isLoading } = useQuery({
    queryFn: () => sdk.admin.order.retrieve(orderData.id, {
      fields: "+items.document.*",
    }),
    queryKey: ["orderData", orderData.id],
    refetchOnWindowFocus: true
  })
  const orderLineItems = queryResult?.order.items as OrderWithDocument[]

  //TABLE
  const columnHelper = createDataTableColumnHelper<OrderWithDocument>()
  const columns = [
    columnHelper.accessor("product_title", {
      header: "Document",
    }),
    columnHelper.accessor("document.status", {
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue() as string

        return (<CustomBadge status={status} />)
      },
    }),
  ]

  const table = useDataTable({
    columns,
    data: orderLineItems || [],
    getRowId: (row) => row.id,
    isLoading,
    onRowClick: (event, row) => {
      navigate(`/document/${row.id}`, { state: { 
        metadata: row.original.metadata,
        orderData: orderData,
        email: orderData.email,
      } })
    }
  })

  const navigate = useNavigate();

  return (

    <Container className="divide-y p-0">
      <div className="flex w-full flex-col justify-center px-6 py-4">
        {/* <Heading level="h2">
            Zamówione dokumenty
          </Heading> */}
        {/* <Heading level="h2">Ordered documents</Heading> */}
        <DataTable instance={table}>
          <Heading level="h2" className="py-4">Ordered documents</Heading>
          {/* <DataTable.Toolbar className="flex flex-col items-start justify-between gap-0 md:flex-row md:items-center">
                        <Heading level="h2">Ordered documents</Heading>
                    </DataTable.Toolbar> */}
          <DataTable.Table />

        </DataTable>
        {/* <Table.Body>
        {orderLineItems?.map((orderItem) => {
          return (
            <Table.Row
              key={orderItem.id}
              className="cursor-pointer [&_td:last-child]:w-[1%] [&_td:last-child]:whitespace-nowrap"
              onClick={() => navigate(`/document/${orderItem.id}`, { state: {orderItem, orderData} })}
              // className="[&_td:last-child]:w-[1%] [&_td:last-child]:whitespace-nowrap"
            >
              <Table.Cell> {orderItem.subtitle} </Table.Cell>
              <Table.Cell>
              <CustomBadge status={orderItem.document?.status ? orderItem.document.status : "-"} />
              </Table.Cell>
              <Table.Cell className="text-right">{orderItem.document ? orderItem.document.id : 0}</Table.Cell>
              <Table.Cell className="text-ui-fg-muted">
                <ActionsButton documentId={orderItem.document ? orderItem.document.id : "#"} />
              </Table.Cell>
            </Table.Row>
          )
        })}
      </Table.Body> */}
      </div>
    </Container>
  )
}


// The widget's configurations
export const config = defineWidgetConfig({
  zone: "order.details.before",
})

export default ProductWidget