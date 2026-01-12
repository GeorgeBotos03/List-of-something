type SearchInputProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
};

export default function SearchInput({
  searchTerm,
  onSearchChange,
}: SearchInputProps) {
  return (
    <input
      type="text"
      placeholder="Search by name or email..."
      className="search"
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  );
}
