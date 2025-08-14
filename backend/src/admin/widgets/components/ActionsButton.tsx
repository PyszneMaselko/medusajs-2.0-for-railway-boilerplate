import { EllipsisHorizontal, PencilSquare, Plus, Trash } from "@medusajs/icons"
import { DropdownMenu, IconButton } from "@medusajs/ui"
import { Link } from "react-router-dom";

export function ActionsButton({ documentId }: { documentId: string }) {

  const documentLink = `/document/${documentId}`

  return (
    <>
    <DropdownMenu>
    <DropdownMenu.Trigger asChild>
      <IconButton>
        <EllipsisHorizontal />
      </IconButton>
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
    <Link to={documentLink}>
      <DropdownMenu.Item className="gap-x-2">
        <PencilSquare className="text-ui-fg-subtle" />
          Open Docx
      </DropdownMenu.Item>
    </Link>
      <DropdownMenu.Item className="gap-x-2">
        <Plus className="text-ui-fg-subtle" />
        Add
      </DropdownMenu.Item>
      <DropdownMenu.Separator />
      <DropdownMenu.Item className="gap-x-2">
        <Trash className="text-ui-fg-subtle" />
        Delete
      </DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu>
  </>
  )
}