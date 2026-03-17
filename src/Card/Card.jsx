import riceIcon from '../assets/rice.jpg'
import styles from './Card.module.css'

function Card({name = 'name-here', desc = 'desc-here'}) {
    return(
        <div className={styles.card}>
            <img src={riceIcon} alt="rice" className={styles['card-image']}/>
            <h2>{name}</h2>
            <p>{desc}</p>
        </div>
    )
}

export default Card