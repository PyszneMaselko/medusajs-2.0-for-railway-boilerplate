import { useState } from "react"
import { defineRouteConfig } from "@medusajs/admin-sdk"
import { useParams } from "react-router-dom"
import { TagSolid } from "@medusajs/icons"
import { useNavigate } from "react-router"
import { useLocation } from "react-router-dom"
import { Container, Button, Text, Textarea, toast } from "@medusajs/ui"
import { useQuery, useQueryClient, useMutation, QueryClient } from "@tanstack/react-query"
import { sdk } from "../../../lib/sdk"


type Prompt = {
  id: string
  prompt: string
  products: any
}
type PromptResponse = {
  prompts: Prompt[]
}

type PromptRequestType = {
  id: string,
  prompt: string,
}

async function updatePrompt(input: PromptRequestType) {
  try {
    const res = await fetch("/admin/update-prompt", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        id: input.id,
        prompt: input.prompt
      })
    });

    toast.success("Success")

    if (!res.ok) toast.error("Error: " + res.status)

    const data = await res.json();
  } catch (error) {

  }
}



const PromptPage = () => {

  const mutation = useMutation({
    mutationFn: updatePrompt,
    onSuccess: () => {
      refetch();
      const queryClient = useQueryClient();
      queryClient.invalidateQueries({
        queryKey: ["prompts"],
      });
    },
    onError: (error) => {
      console.error("Błąd podczas aktualizacji:", error)
    }
  })


  const navigate = useNavigate()
  const location = useLocation()
  const prompt_id = location.state?.prompt_id
  const [newPrompt, setNewPrompt] = useState("")
  // TODO retrieve brands

  const { data, isLoading, refetch } = useQuery<Prompt[]>({
    queryFn: () => sdk.client.fetch(`/admin/list-prompts/${prompt_id}`, {
    }),
    queryKey: ["prompts", prompt_id],
  })

  // TODO configure data table

  const handleUpdateClick = async () => {
    if (!prompt_id || !newPrompt) return
    mutation.mutate({
      id: prompt_id,
      prompt: newPrompt
    })
  }


  return (
    <Container className="divide-y p-4 space-y-4">
      <Text className="mb-2 font-semibold">Aktualny prompt:</Text>
      <Text className="mb-4">{data ? data[0].prompt : "Ładowanie..."}</Text>

      <Textarea
        placeholder="Nowy prompt..."
        value={newPrompt}
        onChange={(e) => setNewPrompt(e.target.value)}
      />

      <Button className="mt-4" onClick={handleUpdateClick}>
        Zaktualizuj Prompt
      </Button>
    </Container>
  )
}

export default PromptPage

export const handle = {
  breadcrumb: () => {
    return "Product prompt"
  }
}