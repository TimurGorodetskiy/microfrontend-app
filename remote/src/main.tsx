import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

const startApp = async () => {
    const { default: App } = await import('./App.tsx')

    createRoot(document.getElementById('root')!).render(
        <StrictMode>
            <App />
        </StrictMode>
    )
}

startApp()