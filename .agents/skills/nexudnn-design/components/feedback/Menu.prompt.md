Glass dropdown menu.

```jsx
<Menu label="Model" items={[
  { id: "a", label: "llama-3.3-70b-q4", icon: "memory", selected: true },
  { id: "b", label: "qwen-2.5-32b", icon: "memory" },
  "—",
  { id: "c", label: "Open Model Foundry…", icon: "open_in_new" },
]} onSelect={pick} />
```
