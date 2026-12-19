import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubTrigger,
  MenuTrigger,
} from "@/registry/default/ui/menu"

export default function MenuDemo() {
  const [statusBar, setStatusBar] = createSignal(true)
  const [position, setPosition] = createSignal("bottom")
  return (
    <Menu>
      <MenuTrigger asChild={(props) => <Button variant="outline" {...props()} />}>Open</MenuTrigger>
      <MenuContent class="w-56">
        <MenuLabel>My account</MenuLabel>
        <MenuGroup>
          <MenuItem value="profile">
            Profile
            <MenuShortcut>⇧⌘P</MenuShortcut>
          </MenuItem>
          <MenuItem value="settings">
            Settings
            <MenuShortcut>⌘S</MenuShortcut>
          </MenuItem>
          <MenuSub>
            <MenuSubTrigger>Invite users</MenuSubTrigger>
            <MenuContent>
              <MenuItem value="email">Email</MenuItem>
              <MenuItem value="message">Message</MenuItem>
            </MenuContent>
          </MenuSub>
        </MenuGroup>
        <MenuSeparator />
        <MenuCheckboxItem value="status-bar" checked={statusBar()} onCheckedChange={setStatusBar}>
          Status bar
        </MenuCheckboxItem>
        <MenuSeparator />
        <MenuLabel>Panel position</MenuLabel>
        <MenuRadioGroup value={position()} onValueChange={(d) => setPosition(d.value)}>
          <MenuRadioItem value="top">Top</MenuRadioItem>
          <MenuRadioItem value="bottom">Bottom</MenuRadioItem>
          <MenuRadioItem value="right">Right</MenuRadioItem>
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuItem value="logout" variant="destructive">
          Log out
          <MenuShortcut>⇧⌘Q</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}
