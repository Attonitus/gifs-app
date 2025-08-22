import { useRef, useState } from "react";
import { Gif } from "../interfaces/gif.interface";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";


export const useGifs = () => {
    const [previousSearches, setPreviousSearch] = useState<string[]>([]);
    const [gifs, setGifs] = useState<Gif[]>([])

    const gifsCache = useRef<Record<string, Gif[]>>({});

    const handleTermClicked = async(term: string) => {

        if(gifsCache.current[term]){
            setGifs(gifsCache.current[term]);
            return;
        }

        const gifsRequested = await getGifsByQuery(term);
        setGifs(gifsRequested)
    }

    const handleSearch = async (query: string) => {
        if (query.length <= 0) return;
        const queryFormatted = query.toLocaleLowerCase().trim();
        if (previousSearches.includes(queryFormatted)) return;
        if (previousSearches.length >= 8) return;

        setPreviousSearch([query, ...previousSearches].splice(0, 8));

        const gifsRequested = await getGifsByQuery(query);
        setGifs(gifsRequested);

        gifsCache.current[query] = gifsRequested;
    }

    return {
        gifs,
        previousSearches,
        handleTermClicked,
        handleSearch
    }
}