Inset segmented switcher for mutually-exclusive views (catalog filters, grid/list).

```jsx
<SegmentedControl
  options={[{ id: "all", label: "All" }, { id: "ext", label: "Extensions" }, { id: "user", label: "User" }]}
  value={tab} onChange={setTab}
/>
```

`mini` for 26px-high inline use. Options accept an optional Material Symbols `icon`.
