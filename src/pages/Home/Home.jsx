import { useNavigate } from "react-router-dom";
import styles from "./Home.module.css";
import {
    FaLaptopCode,
    FaCloud,
    FaRobot,
    FaBullhorn,
    FaMobileAlt,
    FaCogs,
    FaLightbulb,
    FaPalette,
    FaArrowRight,
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
} from "react-icons/fa";



export default function Home() {
    const navigate = useNavigate();
    const services = [
        {
            number: "01",
            title: "Tech Training",
            desc: "We empower individuals and organizations with world-class tech training that bridges the gap between today’s...",
        },
        {
            number: "02",
            title: "Cloud Solutions",
            desc: "Scale smarter with our next-gen cloud solutions. We help organizations migrate, manage, and modernize on...",
        },
        {
            number: "03",
            title: "AI Integration",
            desc: "We help businesses unlock next-gen performance by seamlessly integrating AI into workflows. From...",
        },
        {
            number: "04",
            title: "Digital Marketing",
            desc: "We blend creativity with intelligent automation to deliver strategies that captivate, convert, and...",
        },
        {
            number: "05",
            title: "Custom Software",
            desc: "From concept to deployment, we build scalable, secure, and user-centric software solutions tailored to your...",
        },  

    ]
    return (
        <>
            <section className={styles.heroPage}>
                <h1>Build <span>Smarter</span></h1>
                <h1>Grow <span>Faster</span></h1>
                <h1>Scale with <span>Cloud Crave</span></h1>
                <p>
                    CloudCrave Solutions transforms bold ideas into powerful digital
                    experiences. We specialize in branding, cloud solutions, AI
                    integration, tech training, and custom software that drives real
                    business results.
                </p>
                <div className={styles.ctaContainer}>
                    <button>View Our Work</button>
                    <button className={styles.secondaryBtn}>Get Started</button>
                </div>
                <div className={styles.heroGrid}>
                    <div className={styles.griditems}>
                        <h1>50+</h1>
                        <p>Projects Delivered</p>
                    </div>
                    <div className={styles.griditems}>
                        <h1>35+</h1>
                        <p>Happy Clients</p>
                    </div>
                    <div className={styles.griditems}>
                        <h1>15+</h1>
                        <p>Years Experience</p>
                    </div>
                    <div className={styles.griditems}>
                        <h1>5</h1>
                        <p>Core Projects</p>
                    </div>
                </div>
            </section>

            <section className={styles.ProjectsSection}>
                <h2>What We've Built</h2>
                <p>From concept to deployment — here’s what we’ve accomplished.</p>
            </section>

            <section className={styles.ServicesSection}>
                <div className={styles.servicesIntro}>
                    <p>what we do </p>
                    <h2>Capabilities designed for scale.</h2>
                    <button onClick={() => navigate("/services")}>Learn More <FaArrowRight className={styles.btnIcon} /></button>
                </div>
                <div className={styles.servicesGrid}>
                    {services.map(service => (
                        <div key={service.number} className={styles.serviceCard}>
                            <span>{service.number}</span>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                            <hr />
                            </div>
                    ))}
                </div>
            </section>

            <section className={styles.contactSection}>
                <h1>Let's build something <span>Remarkable</span></h1>
                <button onClick={() => navigate("/contact")} className={styles.cta}>Contact us</button>
            </section>
            <section className={styles.newsletterSection}>
                <h2>Subscribe to Our Newsletter</h2>
                <p>Get the latest updates, insights, and offers directly in your inbox.</p>
                <div className={styles.newsletterContent}>
                    <input type="email" placeholder="Enter your email" />
                    <button>Subscribe</button>
                </div>
            </section>
        </>
    );
}
