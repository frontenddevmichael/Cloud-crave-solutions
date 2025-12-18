import React, { useState, useEffect, useRef } from "react";
import styles from "./Contact.module.css";
import {
    FaArrowRight,
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaEnvelope,
    FaPhone,
    FaUser,
    FaMapMarkerAlt,
    FaCheck,
    FaExclamationCircle,
    FaSpinner,
} from "react-icons/fa";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        service: "",
    });

    const [charCount, setCharCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [hoveredSocial, setHoveredSocial] = useState(null);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: '' });
    const textareaRef = useRef(null);

    // Load saved form data from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('contactFormDraft');
        if (saved) {
            const parsed = JSON.parse(saved);
            setFormData(parsed);
            setCharCount(parsed.message?.length || 0);
        }
    }, []);

    // Save form data to localStorage
    useEffect(() => {
        if (formData.name || formData.email || formData.message) {
            localStorage.setItem('contactFormDraft', JSON.stringify(formData));
        }
    }, [formData]);

    // Trigger visibility animation
    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    // Auto-resize textarea
    const handleTextareaResize = () => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    };

    // Form validation
    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        } else if (formData.name.trim().length < 2) {
            newErrors.name = "Name must be at least 2 characters";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Invalid email format";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        } else if (formData.message.trim().length < 10) {
            newErrors.message = "Message must be at least 10 characters";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Show toast notification
    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: '' }), 5000);
    };

    // Format phone number
    const formatPhone = (value) => {
        const cleaned = value.replace(/\D/g, '');
        if (cleaned.length <= 3) return cleaned;
        if (cleaned.length <= 6) return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            showToast('Please fix the errors in the form', 'error');
            return;
        }

        setIsSubmitting(true);

        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            console.log("Form submitted:", formData);

            showToast('Message sent successfully! We\'ll get back to you soon.', 'success');

            // Clear form and localStorage
            setFormData({
                name: "",
                email: "",
                phone: "",
                message: "",
                service: "",
            });
            setCharCount(0);
            setErrors({});
            localStorage.removeItem('contactFormDraft');

            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        } catch (error) {
            showToast('Something went wrong. Please try again.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Format phone number
        if (name === "phone") {
            const formatted = formatPhone(value);
            setFormData((prev) => ({ ...prev, [name]: formatted }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }

        if (name === "message") {
            setCharCount(value.length);
            handleTextareaResize();
        }

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const socialPlatforms = [
        { icon: FaFacebookF, name: "Facebook", url: "https://www.facebook.com/cloudcrave" },
        { icon: FaInstagram, name: "Instagram", url: "https://www.instagram.com/cloudcrave" },
        { icon: FaTwitter, name: "Twitter", url: "https://twitter.com/cloudcrave" },
        { icon: FaLinkedinIn, name: "LinkedIn", url: "https://www.linkedin.com/company/cloudcrave" },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.bgDecorations}>
                <div className={`${styles.circle} ${styles.circle1}`} />
                <div className={`${styles.circle} ${styles.circle2}`} />
                <div className={styles.dots} />
            </div>

            <section className={`${styles.contact} ${isVisible ? styles.visible : ""}`}>
                <h2 className={`${styles.heading} ${isVisible ? styles.staggerItem1 : ""}`}>
                    Let's build something <span className={styles.remarkableText}>remarkable</span>
                </h2>

                <p className={`${styles.subheading} ${isVisible ? styles.staggerItem2 : ""}`}>
                    Whether you're scaling up or starting fresh, we'd love to hear about your infrastructure challenges.
                </p>

                <div className={styles.contactContent}>
                    <div className={`${styles.contactCard} ${isVisible ? styles.staggerItem3 : ""}`}>
                        <h3 className={styles.cardTitle}>Send Us a Message</h3>

                        <form className={styles.form} onSubmit={handleSubmit} noValidate>
                            <div className={styles.inputGroup}>
                                <label htmlFor="name" className={styles.visuallyHidden}>Your Name</label>
                                <FaUser className={styles.inputIcon} aria-hidden="true" />
                                <input
                                    id="name"
                                    name="name"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={errors.name ? styles.inputError : ''}
                                    aria-invalid={errors.name ? "true" : "false"}
                                    aria-describedby={errors.name ? "name-error" : undefined}
                                    required
                                />
                                {errors.name && (
                                    <span id="name-error" className={styles.errorText}>
                                        {errors.name}
                                    </span>
                                )}
                            </div>

                            <div className={styles.inputGroup}>
                                <label htmlFor="email" className={styles.visuallyHidden}>Your Email</label>
                                <FaEnvelope className={styles.inputIcon} aria-hidden="true" />
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Your Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={errors.email ? styles.inputError : ''}
                                    aria-invalid={errors.email ? "true" : "false"}
                                    aria-describedby={errors.email ? "email-error" : undefined}
                                    required
                                />
                                {errors.email && (
                                    <span id="email-error" className={styles.errorText}>
                                        {errors.email}
                                    </span>
                                )}
                            </div>

                            <div className={styles.inputGroup}>
                                <label htmlFor="phone" className={styles.visuallyHidden}>Your Phone</label>
                                <FaPhone className={styles.inputIcon} aria-hidden="true" />
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    placeholder="Your Phone (Optional)"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    maxLength={14}
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <label htmlFor="message" className={styles.visuallyHidden}>Your Message</label>
                                <textarea
                                    id="message"
                                    ref={textareaRef}
                                    name="message"
                                    placeholder="Tell us about your project"
                                    value={formData.message}
                                    onChange={handleChange}
                                    onInput={handleTextareaResize}
                                    maxLength={500}
                                    className={errors.message ? styles.inputError : ''}
                                    aria-invalid={errors.message ? "true" : "false"}
                                    aria-describedby={errors.message ? "message-error" : undefined}
                                    required
                                />
                                <span className={styles.charCount}>{charCount}/500</span>
                                {errors.message && (
                                    <span id="message-error" className={styles.errorText}>
                                        {errors.message}
                                    </span>
                                )}
                            </div>

                            <div className={styles.inputGroup}>
                                <label htmlFor="service" className={styles.visuallyHidden}>Select Service</label>
                                <select
                                    id="service"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    className={styles.select}
                                >
                                    <option value="">Select Service</option>
                                    <option value="tech-training">Tech Training</option>
                                    <option value="cloud-solutions">Cloud Solutions</option>
                                    <option value="ai-integration">AI Integration</option>
                                    <option value="digital-marketing">Digital Marketing</option>
                                    <option value="software-development">Software Development</option>
                                    <option value="product-development">Product Development</option>
                                    <option value="it-consulting">IT Consulting</option>
                                    <option value="branding-design">Branding & Design</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                className={styles.submitBtn}
                                disabled={isSubmitting}
                            >
                                Submit Messages
                                    <FaArrowRight />
                            </button>
                        </form>
                    </div>

                    <div className={`${styles.contactCard} ${styles.infoCard} ${isVisible ? styles.staggerItem4 : ""}`}>
                        <h3 className={styles.cardTitle}>Connect With Us</h3>

                        <div className={styles.infoItem}>
                            <FaEnvelope className={styles.infoIcon} aria-hidden="true" />
                            <a href="mailto:contact@cloudcraves.com">contact@cloudcraves.com</a>
                        </div>

                        <div className={styles.infoItem}>
                            <FaPhone className={styles.infoIcon} aria-hidden="true" />
                            <a href="tel:+2348033011305">+234 (0) 803 301 1305</a>
                        </div>

                        <div className={styles.infoItem}>
                            <FaMapMarkerAlt className={styles.infoIcon} aria-hidden="true" />
                            <p>
                                3rd Floor Brasas'r Place, 69 Admiralty Way,
                                <br />
                                Lekki Phase 1, Lagos, Nigeria
                            </p>
                        </div>

                        <p><strong>Working Hours:</strong> Mon - Fri, 9am - 6pm</p>

                        <div className={styles.socials} role="list">
                            {socialPlatforms.map((platform, idx) => {
                                const Icon = platform.icon;
                                return (
                                    <a
                                        key={idx}
                                        href={platform.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`${styles.socialIcon} ${hoveredSocial === idx ? styles.socialHover : ""}`}
                                        onMouseEnter={() => setHoveredSocial(idx)}
                                        onMouseLeave={() => setHoveredSocial(null)}
                                        aria-label={`Follow us on ${platform.name}`}
                                        role="listitem"
                                    >
                                        <Icon aria-hidden="true" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className={`${styles.mapContainer} ${isVisible ? styles.staggerItem5 : ""}`}>
                    <a
                        href="https://www.google.com/maps?q=6.4368682993321045,3.503996725988268"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.mapButton}
                    >
                        <FaMapMarkerAlt /> View on Google Maps
                    </a>

                    <iframe
                        src="https://www.google.com/maps?q=6.4368682993321045,3.503996725988268&output=embed"
                        loading="lazy"
                        title="CloudCrave Office Location"
                    />
                </div>
            </section>

            {/* Toast Notification */}
            {toast.show && (
                <div className={`${styles.toast} ${styles[toast.type]}`} role="alert" aria-live="polite">
                    {toast.type === 'success' ? (
                        <FaCheck className={styles.toastIcon} aria-hidden="true" />
                    ) : (
                        <FaExclamationCircle className={styles.toastIcon} aria-hidden="true" />
                    )}
                    <span>{toast.message}</span>
                </div>
            )}
        </div>
    );
}