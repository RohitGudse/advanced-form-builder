export default function Sidebar({ addField }) {
    const types = ["text", "number", "select", "checkbox"];


    return (
        <div className="sidebar">
            <h3>Fields</h3>
            {types.map(t => (
                <button key={t} onClick={() => addField(t)}>
                    +{t}
                </button>
            ))}
        </div>
    );
}