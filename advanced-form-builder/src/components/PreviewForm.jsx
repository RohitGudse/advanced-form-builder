export default function PreviewForm({ fileds }) {
    return (
        <form>
            {fileds.map(f => (
                <div key={f.id}>
                    <label>{f.label}</label>
                    <input required={f.required} />
                </div>
            ))}
        </form>
    )
}