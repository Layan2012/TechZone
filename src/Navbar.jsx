import { useState } from "react"
import "./Navbar.css"

const PHONES = [
    { name: "Iphone 18 pro max", price: "160,000 EGP" },
    { name: "Iphone 17 pro max", price: "75,000 EGP" },
    { name: "Iphone 16 pro max", price: "60,000 EGP" },
    { name: "Iphone 15 pro max", price: "50,000 EGP" },
    { name: "Honor 600 lite", price: "23,000 EGP" },
    { name: "Honor 500", price: "27,000 EGP" },
    { name: "Honor 600", price: "30,000 EGP" },
    { name: "Honor 600 pro", price: "55,000 EGP" },
    { name: "Samsung s26 ultra", price: "95,000 EGP" },
    { name: "Samsung s25 ultra", price: "83,000 EGP" },
    { name: "Samsung s24 ultra", price: "58,000 EGP" },
    { name: "Samsung s23 ultra", price: "37,000 EGP" },
]

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")

    const filteredPhones = PHONES.filter((phone) =>
        phone.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
    )

    const toggleMenu = () => {
        setMenuOpen((prev) => !prev)
        setSearchOpen(false)
    }

    const toggleSearch = () => {
        setSearchOpen((prev) => !prev)
        setMenuOpen(false)
    }

    const handleSelectPhone = (phoneName) => {
        const paragraphs = document.querySelectorAll("p")
        const match = Array.from(paragraphs).find(
            (p) => p.textContent?.trim().toLowerCase() === phoneName.toLowerCase()
        )
        if (match) {
            match.scrollIntoView({ behavior: "smooth", block: "center" })
        }
        setSearchOpen(false)
        setSearchQuery("")
    }

    return (
        <header className="navbar-wrapper">
            <nav className="navbar-container">
                <button
                    type="button"
                    className="navbar-search-btn"
                    onClick={toggleSearch}
                    aria-label="Search phones"
                    aria-expanded={searchOpen}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                </button>

                <div className="navbar-brand">TechZone</div>

                <ul className="navbar-desktop-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About us</a></li>
                    <li><a href="#products">Products</a></li>
                    <li><a href="#contact">Contact us</a></li>
                </ul>

                <button
                    type="button"
                    className={`navbar-hamburger-btn ${menuOpen ? "is-open" : ""}`}
                    onClick={toggleMenu}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    <span className="navbar-hamburger-icon" aria-hidden="true">
                        <span className="navbar-hamburger-line" />
                        <span className="navbar-hamburger-line" />
                        <span className="navbar-hamburger-line" />
                    </span>
                </button>
            </nav>

            {searchOpen && (
                <div className="navbar-mobile-search">
                    <div className="navbar-search-input-row">
                        <input
                            type="text"
                            className="navbar-search-input"
                            placeholder="Search phone names..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            autoFocus
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                className="navbar-search-clear"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search"
                            >
                                ✕
                            </button>
                        )}
                    </div>

                    {searchQuery.trim() !== "" && (
                        <ul className="navbar-search-results">
                            {filteredPhones.length > 0 ? (
                                filteredPhones.map((phone) => (
                                    <li key={phone.name}>
                                        <button
                                            type="button"
                                            className="navbar-search-result-btn"
                                            onClick={() => handleSelectPhone(phone.name)}
                                        >
                                            <span>{phone.name}</span>
                                            <span className="navbar-search-price">{phone.price}</span>
                                        </button>
                                    </li>
                                ))
                            ) : (
                                <li className="navbar-search-empty">No phones found</li>
                            )}
                        </ul>
                    )}
                </div>
            )}

            <div
                className={`navbar-mobile-dropdown-wrapper ${menuOpen ? "is-open" : ""}`}
                aria-hidden={!menuOpen}
            >
                <div className="navbar-mobile-dropdown-inner">
                    <ul className="navbar-mobile-dropdown">
                        <li><a href="#home" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>Home</a></li>
                        <li><a href="#about" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>About</a></li>
                        <li><a href="#products" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>Products</a></li>
                        <li><a href="#contact" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>Contact</a></li>
                    </ul>
                </div>
            </div>
        </header>
    )
}

export default Navbar