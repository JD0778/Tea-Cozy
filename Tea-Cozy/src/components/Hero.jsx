import background from "../assets/Hero/background.jpg";
import styles from "../styles/Hero.module.css";


function Hero () {

    return (
        <div className={styles.container}>

            <div className={styles.hero}>
                <picture>
                    <img src={background} alt="Tea Cozy Background" className={styles.background}/>
                </picture>
            </div>

            <div className={styles.banner}>
                <h2 className={styles.hero_title}>Our Mission</h2>
                <h4>Handpicked, Artisanally Curated, Free Range, Sustainable, Small Batch, Fair Trade, Organic Tea</h4>
            </div>

        </div>
    )
}

export default Hero;