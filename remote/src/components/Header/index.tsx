import './styles.css'

interface HeaderProps {
    title?: string
    links?: string[]
    onLinkClick?: (link: string) => void
}

export default function Header({
                                   title = 'PageBuilder',
                                   links = [],
                                   onLinkClick,
                               }: HeaderProps) {
    const navLinks = links.length ? links : ['Каталог']

    return (
        <header className="header">
            <div className="header__logo">{title}</div>

            <nav className="header__nav">
                {navLinks.map(link => (
                    <button
                        key={link}
                        className="header__link"
                        onClick={() => onLinkClick?.(link)}
                    >
                        {link}
                    </button>
                ))}
            </nav>
        </header>
    )
}