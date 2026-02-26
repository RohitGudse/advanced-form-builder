import {usesState} from "react";
import {v4 as uuid} from "uuid";


export default function useFormSchema() {
    const [fields, setFields] = usesState([]);

    const addField =(type) =>{
        setFields(prev=>[
            ...prev,
            {id:uuid(), type, label: type + "field", required: false}

        ]);
        
    };

    const updateField = (id, data) =>{
        setFields(prev =>
            prev.map(f => f.id == id ? {...f, ...data}:f)

        );
    };

    const removeField = (id) =>{
        setFields(prev => prev.filter(f => f.id !== id));

    };

    return {fields, addField, updateField, removeField};
    
}