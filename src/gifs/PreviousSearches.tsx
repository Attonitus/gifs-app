
interface Props {
    searches : string[],
    handleTermClicked: (term: string) => void
}

export default function PreviousSearches({searches, handleTermClicked}:Props) {
    return (
        <div className="previous-searches">
            <h2>Búsquedas previas</h2>
            <ul className="previous-searches-list">
                {
                    searches.map( term => (
                        <li onClick={() => handleTermClicked(term)} key={term}>{term}</li>
                    ))
                }
            </ul>
        </div>
    )
}
