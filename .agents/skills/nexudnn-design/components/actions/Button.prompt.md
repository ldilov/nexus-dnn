NexuDNN button — use `primary` for the single main action per view, `secondary` outlined for the rest, `write` (magma) only for user write-actions, `danger` for destructive ghosts.

```jsx
<Button variant="primary" icon="rocket_launch">Deploy Instance</Button>
<Button variant="secondary">View Blueprint</Button>
<Button variant="write" icon="download">Install all</Button>
<Button variant="danger">Uninstall</Button>
```

Variants: `primary | secondary | ghost | write | danger` · sizes `sm(28) | md(32) | lg(40)` · `icon`/`trailingIcon` take Material Symbols ligature names · `loading` swaps in a spinner.
