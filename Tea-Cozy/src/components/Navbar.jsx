import logo from '../assets/Logo/logo.png';
import styles from '../styles/Navbar.module.css';
import { Link } from 'react-router-dom';

function Navbar(){

    return (
        <div className={styles.navContainer}>

            <Link to="/">
            <picture>
                <img src={logo} alt="Tea Cozy Logo" className={styles.logo}/>
            </picture>
            </Link>

            <ul className={styles.navLinks}>
                <li><Link to="/hero">Mission</Link></li>
                <li><Link to="/tea-of-the-month">Featured Tea</Link></li>
                <li><Link to="/locations">Locations</Link></li>
            </ul>

        </div>
    );

}

export default Navbar;