import type { Benefit } from '../../data/benefits'
import styles from './benefit.module.css'

export default function BenefitCard({ benefit }: { benefit: Benefit }) {
  return (
    <div style={{ background: benefit.bg }} className={styles.benefitCard}>
      <img src={benefit.icon} alt="" aria-hidden={true} />
      {benefit.text}
    </div>
  )
}
