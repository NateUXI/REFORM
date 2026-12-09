/** `keys` render as key caps; `gesture` renders as plain text. Edit to match the app's real shortcuts. */
export type Keybind = { action: string; keys?: string[]; gesture?: string };

export const keybinds: Keybind[] = [
  { action: "Undo", keys: ["Ctrl", "Z"] },
  { action: "Redo", keys: ["Ctrl", "Shift", "Z"] },
  { action: "Duplicate", keys: ["Ctrl", "D"] },
  { action: "Delete selection", keys: ["Delete"] },
  { action: "Deselect", keys: ["Esc"] },
  { action: "Pan the canvas", gesture: "Middle-click drag" },
  { action: "Reorder tabs", gesture: "Drag the handle" },
];
