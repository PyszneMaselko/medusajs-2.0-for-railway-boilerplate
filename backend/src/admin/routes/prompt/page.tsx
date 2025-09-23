import { defineRouteConfig } from "@medusajs/admin-sdk"
import { TagSolid } from "@medusajs/icons"
import { useNavigate } from "react-router";
import { 
  Container,
} from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../../lib/sdk"
import { useMemo, useState } from "react"
import { 
    Heading,
    createDataTableColumnHelper,
    DataTable,
    DataTablePaginationState,
    useDataTable,
  } from "@medusajs/ui"

type Prompt = {
    id: string
    prompt: string
    products: any
}

type PromptsResponse = {
    prompts: Prompt[]
    count: number
    limit: number
    offset: number
}

const columnHelper = createDataTableColumnHelper<Prompt>()

const columns = [
  columnHelper.accessor("id", {
    header: "ID",
  }),
  columnHelper.accessor("products", {
    header: "Product title",
    cell: ({ getValue }) => {
      const products = getValue() as any[]
      if (!products?.length) return "-"
      return products.map(p => p.title).join(", ")
    },
  }),
  columnHelper.accessor("prompt", {
    header: "Prompt",
  }),
]

const PromptsPage = () => {

    let navigate = useNavigate();

  // TODO retrieve brands
  const limit = 15
const [pagination, setPagination] = useState<DataTablePaginationState>({
  pageSize: limit,
  pageIndex: 0,
})
const offset = useMemo(() => {
  return pagination.pageIndex * limit
}, [pagination])

const { data, isLoading, refetch } = useQuery<PromptsResponse>({
  queryFn: () => sdk.client.fetch(`/admin/list-prompts`, {
    query: {
      limit,
      offset,
    },
  }),
  queryKey: [["prompts", limit, offset]],
})
refetch();

// TODO configure data table
const table = useDataTable({
    columns,
    data: data?.prompts || [],
    getRowId: (row) => row.id,
    rowCount: data?.count || 0,
    isLoading,
    pagination: {
      state: pagination,
      onPaginationChange: setPagination,
    },
    onRowClick: (event, row) => {
        navigate(`/prompt/${row.id}`, { state: { prompt_id: row.id, prompt_content: row.products} })
      }
  })

  return (
    <Container className="divide-y p-0">
      {/* TODO show brands */}
        <DataTable instance={table}>
            <DataTable.Toolbar className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
                <Heading>Document product prompts</Heading>
            </DataTable.Toolbar>
            <DataTable.Table />
                <DataTable.Pagination />
            </DataTable>
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "Prompts",
  icon: TagSolid,
})

export default PromptsPage

export const handle = {
  breadcrumb: () => "Prompts",
}