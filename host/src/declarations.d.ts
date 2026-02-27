declare module 'remote_app/Header' {
    import type React from 'react'
    interface HeaderProps {
        title?:       string
        links?:       string[]
        onLinkClick?: (link: string) => void
    }
    const Header: React.FC<HeaderProps>
    export default Header
}

declare module 'remote_app/Input' {
    import type React from 'react'
    interface InputProps {
        label?:        string
        placeholder?:  string
        value?:        string
        defaultValue?: string
        onChange?:     (e: React.ChangeEvent<HTMLInputElement>) => void
        type?:         string
        error?:        string
        required?:     boolean
        name?:         string
    }
    const Input: React.FC<InputProps>
    export default Input
}

declare module 'remote_app/Form' {
    import type React from 'react'
    interface Component { id: string; name: string; category: string; description: string }
    interface FormProps { onSuccess?: (component: Component) => void }
    const Form: React.FC<FormProps>
    export default Form
}

declare module 'remote_app/Catalog' {
    import type React from 'react'
    interface Component { id: string; name: string; category: string; description: string }
    interface CatalogProps { onSelect?: (component: Component) => void }
    const Catalog: React.FC<CatalogProps>
    export default Catalog
}