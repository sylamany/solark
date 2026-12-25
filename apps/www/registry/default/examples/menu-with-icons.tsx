import { CopyIcon, PencilIcon, ShareIcon, TrashIcon } from "@lucide/solid"

import { Button } from "@/registry/default/ui/button"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@/registry/default/ui/menu"

export default function MenuWithIcons() {
  return (
    <Menu>
      <MenuTrigger asChild={(props) => <Button variant="outline" {...props()} />}>Edit</MenuTrigger>
      <MenuContent class="w-48">
        <MenuItem value="rename">
          <PencilIcon /> Rename
          <MenuShortcut>F2</MenuShortcut>
        </MenuItem>
        <MenuItem value="duplicate">
          <CopyIcon /> Duplicate
          <MenuShortcut>⌘D</MenuShortcut>
        </MenuItem>
        <MenuItem value="share" disabled>
          <ShareIcon /> Share
        </MenuItem>
        <MenuSeparator />
        <MenuItem value="delete" variant="destructive">
          <TrashIcon /> Delete
          <MenuShortcut>⌫</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}
