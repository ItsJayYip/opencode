import { TextAttributes } from "@opentui/core"
import { useTheme } from "../context/theme"
import { useDialog } from "../ui/dialog"

export function DialogScottyPic() {
  const { theme } = useTheme()
  const dialog = useDialog()

  dialog.setSize("medium")

  return (
    <box paddingLeft={2} paddingRight={2} paddingBottom={1} gap={1}>
      <box flexDirection="row" justifyContent="space-between">
        <text fg={theme.text} attributes={TextAttributes.BOLD}>
          Scotty
        </text>
        <text fg={theme.textMuted} onMouseUp={() => dialog.clear()}>
          esc
        </text>
      </box>
      <text fg={theme.text}>
        {"      / \__\n     (    @\___\n     /         O\n    /   (_____/\n   /_____/   U"}
      </text>
    </box>
  )
}