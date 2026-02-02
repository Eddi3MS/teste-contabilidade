import type { Factor } from '../../data/factors'
import styles from './factor.module.css'

export default function FactorCard({ factor }: { factor: Factor }) {
  return (
    <div className={styles.factorCard}>
      <img src={factor.img} alt="" aria-hidden={true} />
      <div>
        <h3>{factor.title}</h3>
        <p className="text-base">{factor.text}</p>
      </div>
    </div>
  )
}
