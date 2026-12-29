import { useTheme } from '../../theme/useTheme';
import { useCart } from '../../context/cart/useCart';
import '../../styles/Header.css';
import { NavLink } from 'react-router-dom';

export function Header() {

    //Estado traido de theme
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    //*Accedo al contexto del cartProvider
    const { totalItems } = useCart();



    return (
        <header className='appHeader'>
            <div className="flex w-full items-center gap-6">

                {/* Logo y nombre */}
                <div className="flex items-center gap-2.5">
                    <img className="h-10 w-10" src="/logo.svg" alt="Commerce" />
                    <p className="m-0 text-[1.15rem] font-extrabold tracking-[-0.03em] text-foreground">Barato.com</p>
                </div>

                {/* Secciones Home, Productos y Carrito */}
                {/* Secciones Home, Productos y Carrito */}
                <nav className="appHeader__nav ml-auto" aria-label="Navegación principal">
                    <ul className="appHeader__navList">
                        <li>
                            <NavLink to="/" end className={({ isActive }) => `appHeader__navLink ${isActive ? "is-active" : ""}`}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/products" className={({ isActive }) => `appHeader__navLink ${isActive ? "is-active" : ""}`}>
                                Productos
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/cart" className={({ isActive }) => `appHeader__navLink ${isActive ? "is-active" : ""}`}>
                                Carrito
                            </NavLink>
                        </li>
                    </ul>
                </nav>

                {/* Carrito y total items */}
                <div className="flex items-center gap-2.5">
                    <span className="relative inline-flex h-5 w-5 items-center justify-center" aria-hidden="true">
                        <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M2.5 3.5h2.2l2.2 11.4a1.8 1.8 0 0 0 1.77 1.46h8.2a1.8 1.8 0 0 0 1.77-1.43L20.2 8H5.6" />
                            <circle cx="9.6" cy="20.2" r="1.2" />
                            <circle cx="17.6" cy="20.2" r="1.2" />
                        </svg>
                        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-background" />
                        {totalItems}
                    </span>

                    <button
                        type="button"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-muted"
                        onClick={toggleTheme}
                        aria-label="Cambiar tema"
                    >
                        {isDark ? (
                            <svg
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="12" r="4.5" fill="#fbbf24" />
                                <g fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round">
                                    <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
                                </g>
                            </svg>
                        ) : (
                            <svg
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="#6366f1" />
                                <path d="M18.6 3.2l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z" fill="#a5b4fc" />
                                <circle cx="21" cy="8.5" r=".9" fill="#a5b4fc" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Header