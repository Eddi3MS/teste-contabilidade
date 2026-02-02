import { useState } from 'react'
import type Swiper from 'swiper'
import { Swiper as SwiperComp, SwiperSlide } from 'swiper/react'
import { factors } from '../../data/factors'
import styles from './factors.module.css'
import FactorCard from '../FactorCard'

export function Factors() {
  const [swiper, setSwiper] = useState<Swiper | null>(null)
  const [active, setActive] = useState(0)

  return (
    <section className={styles.factors}>
      <div>
        <h2 className="heading">
          Fatores que <br />
          determinam quanto
          <br /> você vai pagar
        </h2>
      </div>

      <div className={styles.swiperWrapper}>
        <SwiperComp
          slidesPerView={1.2}
          spaceBetween={24}
          pagination={{ clickable: true }}
          onSwiper={setSwiper}
          onSlideChange={(s) => setActive(s.activeIndex)}
          className={styles.factorsSwiper}
          breakpoints={{
            768: {
              slidesPerView: 2.7,
              spaceBetween: 24,
            },
          }}
        >
          {factors.map((f, i) => (
            <SwiperSlide key={i}>
              <FactorCard factor={f} />
            </SwiperSlide>
          ))}
        </SwiperComp>

        <div className={`${styles.arrows} hidden-mob`}>
          <button
            onClick={() => swiper?.slidePrev()}
            disabled={swiper?.isBeginning}
          >
            <svg
              width="76"
              height="76"
              viewBox="0 0 76 76"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="38" cy="38" r="37.5" stroke="currentColor" />
              <path
                d="M43.9675 29.9675L35.9525 38L43.9675 46.0325L41.5 48.5L31 38L41.5 27.5L43.9675 29.9675Z"
                fill="currentColor"
              />
            </svg>
          </button>
          <button onClick={() => swiper?.slideNext()} disabled={swiper?.isEnd}>
            <svg
              width="76"
              height="76"
              viewBox="0 0 76 76"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="38" cy="38" r="37.5" stroke="currentColor" />
              <path
                d="M32.0325 29.9675L40.0475 38L32.0325 46.0325L34.5 48.5L45 38L34.5 27.5L32.0325 29.9675Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>

        <div className={`${styles.dots} hidden-desktop`}>
          {factors.map((_, i) => (
            <button
              key={i}
              className={i === active ? styles.dotActive : styles.dot}
              onClick={() => swiper?.slideTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
