import { benefits } from '../../data/benefits'
import BenefitCard from '../BenefitCard'
import styles from './benefits.module.css'

export default function Benefits() {
  return (
    <section className={styles.benefits}>
      <h2 className="heading">
        Na contabilidade.com,
        <br />
        você tem planos a partir <br />
        de <span className="heading-bold">R$ 159/mês</span>, já com:
      </h2>

      <div className={styles.content}>
        <div className={styles.imgWrapper}>
          <figure>
            <picture>
              <source
                srcSet="/benefits/benefits-mob.png"
                media="(max-width: 767px)"
              />

              <img
                src="/benefits/benefits.png"
                alt="Mulher sorridente trabalhando em um notebook em um ambiente de escritório."
                loading="lazy"
              />
            </picture>
          </figure>
        </div>

        <div className={styles.benefitsWrapper}>
          {benefits.map((benefit, i) => (
            <BenefitCard key={i} benefit={benefit} />
          ))}
        </div>
      </div>

      <div className={styles.btnWrapper}>
        <a
          href="https://contabilidade.com/planos-e-precos/"
          target="_blank"
          rel="noopener"
          className=""
          title="Conheça os planos e preços"
        >
          Conheça os planos e preços
        </a>
      </div>
    </section>
  )
}
