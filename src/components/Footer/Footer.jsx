import styles from "./Footer.module.css";
import logo from "@/assets/cloud-crave-logo.png";
import partner1 from "@/assets/partner1.png";
import partner2 from "@/assets/partner2.png";
import partner3 from "@/assets/partner3.png";
import partner4 from "@/assets/partner4.png";
import Partner5 from "@/assets/Partner5.png";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";


export default function Footer() {
    return (
        <section className={styles.footer}>
            <div className={styles.partners}>
                <h2>Trusted Partners</h2>
                <div className={styles.partnerLogos}>
                    <img src={partner1} alt="Partner 1" />
                    <img src={partner2} alt="Partner 2" />
                    <img src={partner3} alt="Partner 3" />
                    <img src={partner4} alt="Partner 4" />
                    <img src={Partner5} alt="Partner 5" />
                </div>
            </div>
            <div className={styles.divider}></div>

            <div className={styles.content}>
                <div className={styles.contentGrid}>
                    <div className={styles.footerLogo}>
                        <img src={logo} alt="CloudCrave logo" />
                    </div>

                    <p>
                        CloudCrave Solutions is a leading technology company specializing in
                        innovative digital solutions, comprehensive training programs, and
                        cutting-edge software products that transform businesses.
                    </p>

                    <p>+234 (0) 803 301 1305</p>
                    <p>contact@cloudcraves.com</p>

                    <p>
                        3rd Floor Brasas' Place, 69 Admiralty Way, Lekki Phase 1, Lagos,
                        Nigeria.
                    </p>

                    <div className={styles.socials}>
                        <a href="#" aria-label="Facebook">
                            <FaFacebookF />
                        </a>
                        <a href="#" aria-label="Instagram">
                            <FaInstagram />
                        </a>
                        <a href="#" aria-label="Twitter">
                            <FaTwitter />
                        </a>
                        <a href="#" aria-label="LinkedIn">
                            <FaLinkedinIn />
                        </a>
                    </div>
                </div>

                <div className={styles.contentGrid}>
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/portfolio">Portfolio</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/insights">Insights</Link>
                </div>

                <div className={styles.contentGrid}>
                    <h3>Services</h3>
                    <a href="">Tech Training</a>
                    <a href="">Cloud Solutions</a>
                    <a href="">AI Integrations</a>
                    <a href="">Digital Marketing</a>
                    <a href="">Software Development</a>
                </div>

                <div className={styles.contentGrid}>
                    <h3>Products</h3>
                    <a href="">Switch2Tech Program</a>
                    <a href="">Chatbot Studio</a>
                    <a href="">School Management</a>
                    <a href="">RunIQ – AI Terminal</a>
                </div>
            </div>

            <div className={styles.copyRight}>
                <p>© {new Date().getFullYear()} CloudCrave Solutions. All rights reserved.</p>
                <p>Proudly Nigerian 🇳🇬</p>
            </div>
        </section>
    );
}
