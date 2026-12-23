export type AppView = "studio" | "editor" | "legacy";
const VIEW_KEY = "nexus.ltx23.view";

export function loadView(): AppView {
  try {
    const stored = globalThis.localStorage?.getItem(VIEW_KEY);
    return stored === "legacy" || stored === "editor" ? stored : "studio";
  } catch {
    return "studio";
  }
}

export function saveView(view: AppView): void {
  try {
    globalThis.localStorage?.setItem(VIEW_KEY, view);
  } catch {
    // The selected workspace still lasts for this mount.
  }
}
