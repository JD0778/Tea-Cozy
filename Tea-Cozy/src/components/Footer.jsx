import styles from '../styles/Footer.module.css';

function Footer() {
  return (
    <div className={styles.container}>
        <div>
            <h1>The Tea Cozy</h1>
            <h5>contact@theteacozy.com</h5>
            <h5>917-555-8904</h5>
        </div>
        <div className={styles.copyright}>
            <h5>copyright The Tea Cozy 2017</h5>
        </div>
    </div>
  );
}

export default Footer;