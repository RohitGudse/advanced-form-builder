export default function FieldSettings({ selected, updateField }) {
    if (!selected) return null;

    return (
        <div>
            <input
                value={selected.label}
                onChange={e => updateField(selected.id, { label: e.target.value })}
            />

            <label>
                Required
                <input
                    type="checkbox"
                    checked={selected.required}
                    onChange={e => updateField(selected.id, { required: e.target.checked })} />
            </label>

        </div>
    );
}