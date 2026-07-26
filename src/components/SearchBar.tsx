import { FormEvent, useState } from 'react';

interface SearchBarProps {
  onSearch: (keyword: string) => void;
  disabled: boolean;
}

export default function SearchBar({ onSearch, disabled }: SearchBarProps) {
  const [keyword, setKeyword] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = keyword.trim();
    if (!trimmed) return;
    onSearch(trimmed);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="키워드를 입력하세요 (예: 브이로그)"
        disabled={disabled}
      />
      <button type="submit" disabled={disabled}>
        검색
      </button>
    </form>
  );
}
