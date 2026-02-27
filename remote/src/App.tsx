import Header  from './components/Header/index.tsx'
import Catalog from './components/Catalog/index.tsx'
import Form    from './components/Form/index.tsx'

export default function App() {
    return (
        <div style={{ background: '#0a0a0f', minHeight: '100vh', color: '#e8e8f0' }}>
            <Header title="Remote — Preview" />
            <div style={{ display: 'flex', gap: '24px', padding: '24px' }}>
                <Catalog />
                <Form />
            </div>
        </div>
    )
}