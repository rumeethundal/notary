import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <header className='navbar-header'>BHundal Notary</header>
            <ul className="nav-links">
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar;