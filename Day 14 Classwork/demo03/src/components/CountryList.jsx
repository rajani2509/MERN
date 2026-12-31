export default function CounteryList() {
    const countries = [
        "India", "SriLanka", "Singapur", "Nepal", "Bhutan"
    ]

    return (
        <div className="d-flex justify-content-center mt-4">
            <ul className="list-group">
                {countries.map(item =>
                    <li
                        className="list-group-item"
                        key={item}
                    >
                        {item}
                    </li>
                )}
            </ul>
        </div>
    )
}