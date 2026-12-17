import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/estates';
import { ScrollScaleText } from './ScrollTextScale';

export function ReviewsSection() {
  const prefersReduced = Boolean(useReducedMotion());
  const cardsRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardsRef,
    offset: ['start end', 'end start'],
  });

  const smoothCards = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.3,
  });

  const cardsScale = useTransform(smoothCards, [0, 0.35, 0.72, 1], [0.9, 1, 1, 0.92]);
  const cardsY = useTransform(smoothCards, [0, 0.38, 0.72, 1], [32, 0, 0, -20]);

  return (
    <section id="reviews" className="px-[6%] py-[10vh] max-w-[1160px] mx-auto overflow-x-clip">
      <ScrollScaleText minScale={0.78} peakScale={1.03} exitScale={0.86}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-[clamp(26px,3.2vw,44px)] font-medium tracking-[-0.03em] text-[#141422] dark:text-white text-balance">
              What Buyers Are Saying
            </h2>
          </div>
          <p className="text-sm text-[#141422]/60 dark:text-white/55 max-w-md">
            Explore verified homeowner and investor experiences across Mingora, Saidu Sharif, and Fizagat.
          </p>
        </div>
      </ScrollScaleText>

      <motion.div
        ref={cardsRef}
        style={prefersReduced ? undefined : { scale: cardsScale, y: cardsY }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 will-change-transform origin-center"
      >
        {CLIENT_REVIEWS.map((review, idx) => (
          <motion.article
            key={review.id}
            initial={prefersReduced ? false : { opacity: 0, y: 32, scale: 0.93 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{
              duration: 0.65,
              delay: prefersReduced ? 0 : idx * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={prefersReduced ? undefined : { y: -4 }}
            className="rounded-2xl border border-[#141422]/10 dark:border-white/12 bg-white dark:bg-[#0c0a18] p-6 flex flex-col justify-between transition-colors duration-200 hover:border-[#5243a8]/40 dark:hover:border-[#a48cff]/60 shadow-[0_8px_28px_rgba(20,20,40,0.04)] dark:shadow-none"
          >
            <div>
              {/* Oversized Editorial Quotation Mark inspired by Video 00:08 */}
              <div
                aria-hidden="true"
                className="text-5xl leading-none font-serif text-[#5243a8]/35 dark:text-[#a48cff]/45 select-none mb-2"
              >
                “
              </div>

              <p className="text-[15px] leading-[1.6] text-[#141422]/85 dark:text-white/90">
                {review.text}
              </p>
            </div>

            <div className="mt-7 pt-4 border-t border-[#141422]/8 dark:border-white/10 flex items-center justify-between gap-3">
              <div>
                <strong className="block text-sm font-medium text-[#141422] dark:text-white">
                  {review.name}
                </strong>
                <span className="block mt-0.5 text-xs text-[#141422]/55 dark:text-white/50">
                  {review.roleLocation}
                </span>
              </div>

              <div
                className="flex items-center gap-0.5 text-amber-500 dark:text-[#ffd36b] shrink-0"
                aria-label={`${review.stars} out of 5 stars`}
              >
                {Array.from({ length: review.stars }).map((_, sIdx) => (
                  <Star key={sIdx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
