import { useEffect, useState } from "react";
import styles from "./Nav.module.css";
import logo from "@/assets/cloud-crave-logo.png";
import { Link, useNavigate } from "react-router-dom";

export default function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 0);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
            <div className={styles.navLogo}>
                <img src={logo} alt="Cloud Crave" className={styles.logo} />
            </div>

            <button
                className={`${styles.menuToggle} ${menuOpen ? styles.active : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <div className={`${styles.navLinks} ${menuOpen ? styles.active : ""}`}>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/portfolio">Portfolio</Link>
                <Link to="/products">Products</Link>
                <Link to="/services">Services</Link>
                <Link to="/insights">Insights</Link>
            </div>

            <button
                className={styles.cta}
                onClick={() => navigate("/contact")}
            >
                Contact us
            </button>
        </nav>
    );
}
