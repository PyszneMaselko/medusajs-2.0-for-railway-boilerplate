import { Drawer, Button, DataTablePaginationState, ProgressAccordion, Text, Copy } from "@medusajs/ui"
import { ReactNode } from "react"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../../../lib/sdk"
import { useMemo, useState } from "react"

type PromptDrawerRootProps = {
    children: ReactNode
}

type PromptsResponse = {
    prompts: Prompt[]
    count: number
    limit: number
    offset: number
}

type Prompt = {
    id: string
    prompt: string
    products: any
}

function PromptDrawerRoot({ children }: PromptDrawerRootProps) {
    return <Drawer>{children}</Drawer>
}

function PromptDrawerTrigger() {
    return (
        <Drawer.Trigger asChild>
            <Button
                className="max-h-5 px-4 rounded-lg w-full"
                variant="transparent"
                onClick={() => console.log("Prompts clicked")}
            >
                Prompts
            </Button>
        </Drawer.Trigger>
    )
}

function PromptDrawerContent() {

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
    refetch()

    const promptsList = data?.prompts || []

    return (
        <Drawer.Content>
            <Drawer.Header>
                <Drawer.Title>Prompts</Drawer.Title>
                <Drawer.Description className="text-ui-fg-subtle">
                    Lista dostępnych promptów
                </Drawer.Description>
            </Drawer.Header>

            <Drawer.Body>
                {promptsList.length === 0 ? (
                    <Text size="small">Brak dostępnych promptów</Text>
                ) : (
                    <div className="w-full">
                        <ProgressAccordion type="single" collapsible>
                            {promptsList.map((item, index) => {
                                const products = (item.products || []) as any[]
                                const productTitles =
                                    products.length > 0
                                        ? products.map((p) => p.title).join(", ")
                                        : "-"

                                return (
                                    <ProgressAccordion.Item
                                        key={index}
                                        value={`prompt-${index}`}
                                    >
                                        <ProgressAccordion.Header className="flex flex-row justify-between items-center">
                                            <Text>
                                                {productTitles}
                                            </Text>
                                            <div>
                                                <Copy className="mr-3" content={item.prompt} />
                                            </div>
                                        </ProgressAccordion.Header>
                                        <ProgressAccordion.Content>
                                            <div className="pb-4 space-y-2">
                                                <Text size="small" className="text-ui-fg-subtle">
                                                    {item.prompt}
                                                </Text>
                                            </div>
                                        </ProgressAccordion.Content>
                                    </ProgressAccordion.Item>
                                )
                            })}
                        </ProgressAccordion>
                    </div>
                )}
            </Drawer.Body>
        </Drawer.Content>
    )
}

// Łączenie w jeden "namespace component"
export const PromptDrawer = Object.assign(PromptDrawerRoot, {
    Trigger: PromptDrawerTrigger,
    Content: PromptDrawerContent,
})
