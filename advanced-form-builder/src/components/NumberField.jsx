export default function NumberField({ field }) {
    return (
        <div>
            <label>{field.label}</label>
            <input type="number" />
        </div>
    )
}