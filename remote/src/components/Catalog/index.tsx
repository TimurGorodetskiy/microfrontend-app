import {useState} from 'react'
import {useQuery} from '@apollo/client/react'
import {GET_COMPONENTS} from '../../graphql/queries'
import './styles.css'
import type {Component, GetComponentsData, GetComponentsVars} from '../../types'
import {CATEGORIES, ICONS} from "./config.ts";


interface CatalogProps {
    onSelect?: (component: Component) => void
}

export default function Catalog({onSelect}: CatalogProps) {
    const [activeId, setActiveId] = useState<string | null>(null)
    const [category, setCategory] = useState<string | null>(null)

    const {data, loading, error} = useQuery<GetComponentsData, GetComponentsVars>(
        GET_COMPONENTS,
        {variables: {category}}
    )

    const components = data?.components ?? []

    const handleSelect = (comp: Component) => {
        setActiveId(comp.id)
        onSelect?.(comp)
    }

    return (
        <aside className="catalog">
            <div className="catalog__filter-bar">
                {CATEGORIES.map(cat => {
                    const isActive = category === (cat === 'все' ? null : cat)
                    return (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat === 'все' ? null : cat)}
                            className={`catalog__filter-btn ${isActive ? 'catalog__filter-btn--active' : ''}`}
                        >
                            {cat}
                        </button>
                    )
                })}
            </div>

            {loading && <div className="catalog__loading">Загрузка...</div>}
            {error && <div className="catalog__error">Ошибка: {error.message}</div>}

            {!loading && !error && (
                <ul className="catalog__list">
                    {components.map(comp => (
                        <li
                            key={comp.id}
                            onClick={() => handleSelect(comp)}
                            className={`catalog__item ${activeId === comp.id ? 'catalog__item--active' : ''}`}
                        >
              <span className="catalog__icon">
                {ICONS[comp.category] ?? '📦'}
              </span>
                            {comp.name}
                        </li>
                    ))}
                </ul>
            )}
        </aside>
    )
}