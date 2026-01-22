import background from '../assets/Locations/img-locations-background.jpg';
import styles from '../styles/Locations.module.css';

function Locations(){
    return (
        <div className={styles.container}>
            <div>
                <picture>
                    <img src={background} alt="Locations Background" className={styles.background}/>
                </picture>
            </div>

            <h1 className={styles.locationTitle}>Locations</h1>

            <div className={styles.locationContainer}>

                <div className={styles.location1}>
                    <h3>Oakdale</h3>
                    <p>515 Crescent Avenue</p>
                    <p>Second Floor</p>
                    <p>Portland, Maine</p>
                </div>

                <div className={styles.location2}>
                    <h3>Downtown</h3>
                    <p>384 West 4th St</p>
                    <p>Suite 108</p>
                    <p>Portland, Maine</p>
                </div>

                <div className={styles.location3}>
                    <h3>East Bayside</h3>
                    <p>3433 Phisherman's Avenue</p>
                    <p>(Northwest Corner)</p>
                    <p>Portland, Maine</p>
                </div>
            </div>
        </div>
    )
}

export default Locations;