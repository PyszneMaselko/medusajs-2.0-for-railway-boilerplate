import { Container, Heading, Button } from "@medusajs/ui"
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { InferTypeOf } from "@medusajs/framework/types"
import { Document as DocumentType } from "../../../../modules/documents/models/document"
import { sdk } from "../../../lib/sdk"
import {
    createDataTableColumnHelper,
    DataTable,
    DataTablePaginationState,
    DataTableSortingState,
    useDataTable,
} from "@medusajs/ui"
import { EllipsisHorizontal, PencilSquare, Plus, Trash, ArrowDownTray } from "@medusajs/icons"
import { DropdownMenu, IconButton } from "@medusajs/ui"
import {
    Link,
} from "react-router-dom"

interface PDFViewerProps {
    setDocumentFunc: Function;
}



const Sidebar: React.FC<PDFViewerProps> = ({ setDocumentFunc }) => {
    const [documents, setDocuments] = useState<InferTypeOf<typeof DocumentType>[] | undefined>();
    const [selectedId, setSelectedId] = useState<string | null>(null);


    const { data, isLoading, refetch } = useQuery<InferTypeOf<typeof DocumentType>[] | undefined>({
        queryKey: ["documents"],
        queryFn: () => sdk.client.fetch(`/admin/list-temp-documents`),
    })

    // fetchOrderItem();

    async function fetchOrderItem() {
        if (data) {
            setDocuments(data);
            if (data[0]) {
                setDocumentFunc(data[0]);
                if (selectedId == undefined) {
                    setSelectedId(data[0].id);
                }
            }
        }
        else setDocumentFunc(undefined)
    }

    useEffect(() => {
        fetchOrderItem();
        console.log("useEffect")
    }, [data])

    async function deleteFile(id: string) {
        console.log(`Deleting: ${id}`);

        const res = await fetch('http://localhost:9000/admin/delete-temp-document', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id })
        });

        const text = await res.text();

        if (!res.ok) {
            console.error(`Błąd: ${res.status} ${res.statusText}\n${text}`);
            throw new Error(`Usuwanie nie powiodło się`);
        }
        refetch();
    }


    //TABLE
    const columnHelper = createDataTableColumnHelper<InferTypeOf<typeof DocumentType>>()
    const columns = [
        columnHelper.accessor("created_at", {
            header: "Date",
            enableSorting: true,
            sortLabel: "created_at",
            sortAscLabel: "A-Z",
            cell: ({ row, getValue }) => {
                const isSelected = row.original.id === selectedId;
                const raw = getValue();
                const date = new Date(raw);

                const formattedYear = date.toLocaleString("pl-PL", {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                });

                const formattedHour = date.toLocaleString("pl-PL", {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    timeZone: 'UTC'
                });

                return (
                    <span className={isSelected ? "text-ui-fg-base" : "text-ui-fg-disabled"}>{formattedYear} {formattedHour}</span>
                )
            },
        }),
        columnHelper.display({
            id: 'actions',
            cell: ({ row }) => {
                const id = row.original.id;
                return (
                    <div className="flex justify-end" onClick={
                        () => {
                            setDocumentFunc(row.original as unknown as DocumentType);
                            setSelectedId(row.original.id);
                        }
                    }>
                        <DropdownMenu>
                            <DropdownMenu.Trigger asChild>
                                <IconButton>
                                    <EllipsisHorizontal />
                                </IconButton>
                            </DropdownMenu.Trigger>
                            <DropdownMenu.Content>
                                <Link to={row.original.docx_file_url}>
                                    <DropdownMenu.Item className="gap-x-2">
                                        <ArrowDownTray className="text-ui-fg-subtle" />
                                        .docx
                                    </DropdownMenu.Item>
                                </Link>
                                <DropdownMenu.Separator />
                                <DropdownMenu.Item className="gap-x-2 group" onClick={() => deleteFile(id)}>
                                    <Trash className="group-hover:text-ui-fg-error transition-colors" />
                                    Delete
                                </DropdownMenu.Item>
                            </DropdownMenu.Content>
                        </DropdownMenu>
                    </div >
                );
            },
        })
    ]

    const table = useDataTable({
        columns,
        data: documents || [],
        getRowId: (row) => row.id,
        isLoading,
        onRowClick: (event, row) => {
            setDocumentFunc(row.original as unknown as DocumentType);
            setSelectedId(row.original.id);
        },
    })


    return (
        <Container className="w-96 border-l p-4 flex flex-col h-full">
            <div className="flex-1 overflow-auto">
                <DataTable instance={table}>
                    <DataTable.Table />
                </DataTable>
            </div>

            <Button className="w-full mt-4" onClick={() => setDocumentFunc(undefined)}>
                Create new
            </Button>
        </Container>
    );
}

export default Sidebar