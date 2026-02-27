import {ChangeEvent, useState} from 'react'
import './styles.css'

interface InputProps {
    label?: string
    placeholder?: string
    value?: string
    defaultValue?: string
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void
    type?: string
    error?: string
    required?: boolean
    name?: string
}

export default function Input({
                                  label,
                                  placeholder = '',
                                  value,
                                  defaultValue = '',
                                  onChange,
                                  type = 'text',
                                  error,
                                  required = false,
                                  name,
                              }: InputProps) {
    const [internalVal, setInternalVal] = useState(defaultValue)

    const isControlled = value !== undefined
    const currentValue = isControlled ? value : internalVal

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (!isControlled) setInternalVal(e.target.value)
        onChange?.(e)
    }

    return (
        <div className="input-wrapper">
            {label && (
                <label className="input__label">
                    {label} {required && <span className="input__required">*</span>}
                </label>
            )}

            <input
                name={name}
                type={type}
                placeholder={placeholder}
                value={currentValue}
                onChange={handleChange}
                className={`input__field ${error ? 'input__field--error' : ''}`}
            />

            {error && <span className="input__error">⚠ {error}</span>}
        </div>
    )
}