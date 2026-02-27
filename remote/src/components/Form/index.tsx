import React, { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import Input from '../Input/index.tsx'
import { ADD_COMPONENT, GET_COMPONENTS } from '../../graphql/queries'
import './styles.css'
import type { Component, AddComponentData, AddComponentVars } from '../../types'

interface FormProps {
    onSuccess?: (component: Component) => void
}

interface FormFields {
    name:        string
    category:    string
    description: string
}

interface FormErrors {
    name?:     string
    category?: string
}

export default function Form({ onSuccess }: FormProps) {
    const [fields, setFields] = useState<FormFields>({ name: '', category: '', description: '' })
    const [errors, setErrors] = useState<FormErrors>({})
    const [successMsg, setSuccess] = useState('')

    const [addComponent, { loading }] = useMutation<AddComponentData, AddComponentVars>(
        ADD_COMPONENT,
        {
            refetchQueries: [{ query: GET_COMPONENTS }],
            onCompleted: (data) => {
                setSuccess(`✓ «${data.addComponent.name}» добавлен!`)
                setFields({ name: '', category: '', description: '' })
                setTimeout(() => setSuccess(''), 3000)
                onSuccess?.(data.addComponent)
            },
        }
    )

    const validate = (): FormErrors => {
        const errs: FormErrors = {}
        if (!fields.name.trim())     errs.name     = 'Обязательное поле'
        if (!fields.category.trim()) errs.category = 'Обязательное поле'
        return errs
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length) { setErrors(errs); return }
        setErrors({})
        await addComponent({ variables: fields })
    }

    const setField =
        (key: keyof FormFields) =>
            (e: React.ChangeEvent<HTMLInputElement>) =>
                setFields(prev => ({ ...prev, [key]: e.target.value }))

    return (
        <div className="form">
            <h3 className="form__title">Новый компонент</h3>

            <form onSubmit={handleSubmit}>
                <div className="form__grid">
                    <Input
                        label="Название"
                        placeholder="MyButton"
                        value={fields.name}
                        onChange={setField('name')}
                        error={errors.name}
                        required
                    />
                    <Input
                        label="Категория"
                        placeholder="ui / layout"
                        value={fields.category}
                        onChange={setField('category')}
                        error={errors.category}
                        required
                    />
                    <div className="form__full">
                        <Input
                            label="Описание"
                            placeholder="Что делает компонент..."
                            value={fields.description}
                            onChange={setField('description')}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`form__btn ${loading ? 'form__btn--loading' : ''}`}
                >
                    {loading ? 'Отправляем...' : 'Добавить →'}
                </button>
            </form>

            {successMsg && <p className="form__success">{successMsg}</p>}
        </div>
    )
}