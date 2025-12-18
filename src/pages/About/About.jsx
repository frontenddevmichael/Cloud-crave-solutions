import Nav from "../../components/Nav/Nav"
import Footer from "../../components/Footer/Footer"
import styles from "./About.module.css"

export default function About(){
    return(
        <>
        <Nav />
        <section className={styles.aboutSection}>
            <h1>About Us</h1>
            <div className={styles.gridContent}>
                <div className={styles.contentGrid}>
                    <h3>Our Story</h3>
                        <p></p>
                </div>
                <div className={styles.contentGrid}></div>
                <div className={styles.contentGrid}></div>
                <div className={styles.contentGrid}></div>
            </div>
        </section>
        <Footer />
        </>
    )
}