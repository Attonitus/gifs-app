import GifList from "./gifs/GifList";
import { useGifs } from "./gifs/hooks/useGifs";
import PreviousSearches from "./gifs/PreviousSearches";
import CustomHeader from "./shared/components/CustomHeader";
import SearchBox from "./shared/components/SearchBox";

export default function GifsApp() {

    const { gifs, previousSearches, handleSearch, handleTermClicked } = useGifs();

    return (
        <>
            <CustomHeader title="Buscador de gifs" description="Descubre y comparte el gif perfecto" />

            <SearchBox handleSearch={handleSearch} placeholder="Buscar gifs" />

            <PreviousSearches searches={previousSearches} handleTermClicked={handleTermClicked} />

            <GifList gifs={gifs} />

        </>
    )
}
