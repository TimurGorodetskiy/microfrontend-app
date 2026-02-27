import { Suspense, lazy, useState } from 'react'
import { ApolloProvider } from '@apollo/client/react'
import { apolloClient } from './client.ts'
import NotificationManager from './components/NotificationManager/index.tsx'
import './index.css'
import type { Component } from './types'

const Header  = lazy(() => import('remote_app/Header'))
const Catalog = lazy(() => import('remote_app/Catalog'))
const Form    = lazy(() => import('remote_app/Form'))

function Loading() {
    return <div className="app__loading">Загрузка из Remote...</div>
}

function SelectedComponent({ component }: { component: Component }) {
    return (
        <div className="selected-component">
            <div className="selected-component__label">ВЫБРАН</div>
            <div className="selected-component__name">{component.name}</div>
            <div className="selected-component__meta">
                {component.category} — {component.description}
            </div>
        </div>
    )
}

export default function App() {
    const [selected, setSelected] = useState<Component | null>(null)

    return (
        <ApolloProvider client={apolloClient}>
            <NotificationManager />

            <div className="app">
                <Suspense fallback={<Loading />}>
                    <Header title="PageBuilder" />
                </Suspense>

                <div className="app__layout">
                    <Suspense fallback={<Loading />}>
                        <Catalog onSelect={setSelected} />
                    </Suspense>

                    <main className="app__main">
                        {selected
                            ? <SelectedComponent component={selected} />
                            : <div className="app__placeholder">← Выберите компонент из каталога</div>
                        }

                        <Suspense fallback={<Loading />}>
                            <Form onSuccess={setSelected} />
                        </Suspense>
                    </main>
                </div>
            </div>
        </ApolloProvider>
    )
}