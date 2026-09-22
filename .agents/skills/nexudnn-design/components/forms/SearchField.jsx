/* NexuDNN SearchField — recessed input with leading search glyph. */
export function SearchField({ placeholder = "Search…", value, onChange, mono = false }) {
  return (
    <div className="search-field">
      <span className="material-symbols-outlined">search</span>
      <input
        type="search"
        className="input-recess"
        style={mono ? { fontFamily: "var(--font-mono)", fontSize: "12.5px" } : undefined}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
      />
    </div>
  );
}
