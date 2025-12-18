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


import styles from "./Service.module.css"

export default function Service() {
    const services = [
        {
            icon: <FaLaptopCode />,
            title: "Tech Training",
            desc: "We empower individuals and organizations with world-class tech training that bridges the gap between today’s...",
            contents: [
                "Hands-on coding bootcamps & workshops",
                "Mentorship from industry professionals",
                "Certifications in AI, cloud, dev, etc.",
            ],
        },
        {
            icon: <FaCloud />,
            title: "Cloud Solutions",
            desc: "Scale smarter with our next-gen cloud solutions. We help organizations migrate, manage, and modernize on...",
            contents: [
                "Cloud migration & modernization",
                "Cloud security & compliance",
                "Platform as a Service (PaaS)",
            ],
        },
        {
            icon: <FaRobot />,
            title: "AI Integration",
            desc: "We help businesses unlock next-gen performance by seamlessly integrating AI into workflows. From...",
            contents: [
                "Personalization",
                "Natural Language Processing (NLP)",
                "Smart Recommendations",
                "Self-Learning Systems (Machine Learning)",
            ],
        },
        {
            icon: <FaBullhorn />,
            title: "Digital Marketing",
            desc: "We blend creativity with intelligent automation to deliver strategies that captivate, convert, and...",
            contents: [
                "Social Media Management",
                "Better User Experience",
                "Search Engine Optimization (SEO)",
                "Pay Per Click Advertising (PPC)",
            ],
        },
        {
            icon: <FaMobileAlt />,
            title: "Software Development",
            desc: "Our software development service builds robust, intelligent, and secure digital solutions for the next generation...",
            contents: [
                "Full-stack web & mobile app development",
                "Secure, scalable backend architecture",
                "Continuous deployment & testing pipelines",
            ],
        },
        {
            icon: <FaCogs />,
            title: "Product Development",
            desc: "We turn bold ideas into disruptive products with end-to-end product development that’s agile, scalable, and...",
            contents: [
                "End-to-end product lifecycle management",
                "UI/UX research & testing",
                "Agile project management",
            ],
        },
        {
            icon: <FaLightbulb />,
            title: "IT Consulting",
            desc: "Transform your business with expert guidance in today’s fast-paced digital landscape...",
            contents: [
                "IT Strategy Development",
                "Cloud Migration & Optimization",
                "Cybersecurity Consulting",
                "Business Continuity Planning",
            ],
        },
        {
            icon: <FaPalette />,
            title: "Branding & Design",
            desc: "Create powerful brand identities that resonate with your audience and drive business growth...",
            contents: [
                "Logo & visual identity creation",
                "Brand strategy workshops",
                "UI/UX & web design",
            ],
        },
    ];
    return (
        <>
            <section className={styles.ServicesSection}>

                <h2>What We Offer</h2>
                <p>Tailored cloud solutions designed to scale your business securely and efficiently</p>
                <div className={styles.ServicesGrid}>
                    {services.map((service, index) => (
                        <div key={index} className={styles.ServiceCard}>
                            <div className={styles.icon}>{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                            <div className={styles.serviceContents}>
                                {service.contents.map((item, idx) => (
                                    <p key={idx}>{item}</p>
                                ))}
                            </div>
                            <hr />
                            <button>Learn More <FaArrowRight className={styles.btnIcon} /></button>
                        </div>
                    ))}
                </div>
            </section>


        </>
    )
}