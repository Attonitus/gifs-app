
interface Props {
    title: string,
    description?: string,
}

export default function CustomHeader({description, title}: Props) {
    return (
        <div className="content-center">
            <h1>{title}</h1>
            {
                description && <p>{description}</p>
            }

        </div>
    )
}
