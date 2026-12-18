export default function SearchBar({ value, onChange }) {
  return <input type="search" placeholder="Search students..." value={value}
    onChange={(e) => onChange(e.target.value)} aria-label="Search students" />;
}
