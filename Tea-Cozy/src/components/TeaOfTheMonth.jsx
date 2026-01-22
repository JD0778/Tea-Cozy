import berryblitz from '../assets/totm/berryblitz.jpg';
import donut from '../assets/totm/img-donut.jpg';
import bedford from '../assets/totm/bedford-bizarre.jpg';
import rum from '../assets/totm/spiced-rum.jpg';
import styles from '../styles/TeaOfTheMonth.module.css';

function TeaOfTheMonth() {
    return(
        <div className={styles.container}>

            <div>
                <h2>Tea Of the Month</h2>
                <h4>What's Steeping at The Tea Cozy?</h4>
            </div>
            
            <div className={styles.imagesContainer}>
            <div>
                <picture>
                    <img src={berryblitz} alt="Berry Blitz Tea" className={styles.teas}/>
                </picture>
                <h4 className={styles.description}>Fall Berry Blitz Tea</h4>
            </div>

            <div>
                <picture>
                    <img src={rum} alt="Spiced Rum Tea" className={styles.teas}/>
                </picture>
                <h4 className={styles.description}>Spiced Rum Tea</h4>
            </div>

            <div>
                <picture> 
                    <img src={donut} alt="Donut Shop Tea" className={styles.teas}/>
                </picture>
                <h4 className={styles.description}>Seasonal Donuts</h4>
            </div>
            
           
            <div>
                <picture> 
                    <img src={donut} alt="Donut Shop Tea" className={styles.teas}/>
                </picture>
                <h4 className={styles.description}>Myrtle Ave Tea</h4>
            </div>

            <div>
                <picture>
                    <img src={bedford} alt="Bedford Bizarre Tea" className={styles.teas}/>
                </picture>
                <h4 className={styles.description}>Bedford Bizarre Tea</h4>
            </div>
        </div>
    </div>
    )
}

export default TeaOfTheMonth;