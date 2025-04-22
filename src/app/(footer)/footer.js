"use client";

import Link from 'next/link';
import styles from './footer.module.css';
import Marquee from "react-fast-marquee";

const Footer = () => {
/*     const [marqueeKey, setMarqueeKey] = useState(0);

    // Restart animation on component update to prevent flickering
    useEffect(() => {
        setMarqueeKey((prev) => prev + 1);
    }, []);
 */
    return (
        <div className={styles.footer}>
            <Marquee className={styles.marqueeText} gradient={false} speed={50}>
                &nbsp; Let&apos;s work together &nbsp; * &nbsp; Let&apos;s work together
            </Marquee>

            <div className={styles.contactDetails}>
                <Link target='_blank' href="mailto:adenijioluwadamilola9@gmail.com">isaackayode04@gmail.com</Link>
                <a href="tel:+2348133842457" target="_blank" rel="noopener noreferrer"> +234 813 384 2457 </a>
            </div>
            
            <div className={styles.copyRight}>
                <p>© Isaac Kayode</p>
                <p>Coded by <Link target='_blank' href="https://www.facebook.com/profile.php?id=61571406335662" >GMTDevs</Link> </p>
            </div>
                   
        </div>
    )
};

export default Footer;