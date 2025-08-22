import { useEffect, useState } from "react"

interface Props {
    placeholder: string,
    handleSearch: (query: string) => void
}

export default function SearchBox({placeholder, handleSearch}: Props) {

    const [query, setQuery] = useState('');

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            handleSearch(query);
        }, 700);

        return () => {
            clearTimeout(timeoutId);
        }
    }, [query, handleSearch]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if(event.key === "Enter") handleSearch(query);
    }

    return (
        <div className="search-container">
            <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            type="text" placeholder={placeholder} />
            <button onClick={() => handleSearch(query)}>Buscar</button>
        </div>
    )
}
