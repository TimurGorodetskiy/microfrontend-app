import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

const startApp = async () => {
    if (import.meta.env.DEV) {
        const { worker } = await import('./mocks/browser.ts')
        await worker.start({ onUnhandledRequest: 'bypass' })
    }

    const { default: App } = await import('./App.tsx')

    createRoot(document.getElementById('root')!).render(
        <StrictMode>
            <App />
        </StrictMode>
    )
}

startApp()