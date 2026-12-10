import { Star } from 'lucide-react';
import {
  getReviewsForPage,
  type ReviewServiceFocus,
  type ServiceReviewItem,
} from '../../data/serviceReviewsData';

interface InfiniteReviewsMarqueeProps {
  focus?: ReviewServiceFocus;
}

function ReviewCard({ item }: { item: ServiceReviewItem }) {
  return (
    <article className="flex w-[320px] shrink-0 flex-col justify-between rounded-[28px] border border-[#170204]/10 bg-white/75 p-5 shadow-[0_18px_45px_-15px_rgba(23,2,4,0.1)] backdrop-blur-sm sm:w-[370px] md:w-[410px]">
      <div>
        {/* Unique Bespoke Scene Photo */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#170204]">
          <img
            src={item.imageUrl}
            alt={item.company}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-[#170204]/80 px-3 py-1 font-hud text-[9px] tracking-[0.2em] text-[#F7F5E4] uppercase backdrop-blur-md">
            {item.sector}
          </span>
        </div>

        {/* Minimal 5 Stars */}
        <div
          className="mt-4 flex items-center gap-1"
          aria-label="5 de 5 estrellas"
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className="h-3.5 w-3.5 fill-[#C22F29] text-[#C22F29]"
            />
          ))}
        </div>

        {/* Concise Quote */}
        <blockquote className="font-display mt-3 text-[15px] leading-[1.48] font-normal text-[#170204] md:text-base">
          “{item.quote}”
        </blockquote>
      </div>

      {/* Author Signature */}
      <div className="mt-5 flex items-center gap-3 border-t border-[#170204]/10 pt-3.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#170204] font-display text-[11px] font-bold tracking-wider text-[#F7F5E4]">
          {item.initials}
        </div>
        <div className="min-w-0">
          <p className="font-display truncate text-sm font-bold text-[#170204]">
            {item.author}
          </p>
          <p className="font-hud truncate text-[9px] tracking-[0.18em] text-[#877C74] uppercase">
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}

export function InfiniteReviewsMarquee({
  focus = 'all',
}: InfiniteReviewsMarqueeProps) {
  const reviews = getReviewsForPage(focus);

  return (
    <section className="relative w-full overflow-hidden border-t border-[#170204]/12 bg-[#F7F5E4] py-20 text-[#170204] md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        <div className="flex flex-col justify-between gap-4 pb-12 md:flex-row md:items-end">
          <div>
            <span className="font-hud text-[10px] font-medium tracking-[0.26em] text-[#C22F29] uppercase">
              EXPERIENCIAS REALES EN CAMPO
            </span>
            <h2 className="font-display mt-2 max-w-2xl text-3xl leading-[1.06] font-extrabold tracking-tight text-[#170204] md:text-5xl">
              Lo que dicen quienes operan bajo nuestra custodia
              <span className="text-[#C22F29]">.</span>
            </h2>
          </div>
          <span className="font-hud text-[10px] tracking-[0.22em] text-[#877C74] uppercase">
            +150 CLIENTES ACTIVOS EN NUEVO LEÓN
          </span>
        </div>
      </div>

      {/* Infinite Marquee Stage with True Lateral Optical Blur Curtains */}
      <div className="relative w-full overflow-hidden py-3">
        {/* Left Lateral Blur + Dissolve Curtain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 sm:w-32 md:w-52"
        >
          <div
            className="absolute inset-0 backdrop-blur-md"
            style={{
              maskImage: 'linear-gradient(to right, black 25%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, black 25%, transparent 100%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F5E4] via-[#F7F5E4]/75 to-transparent" />
        </div>

        {/* Right Lateral Blur + Dissolve Curtain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 sm:w-32 md:w-52"
        >
          <div
            className="absolute inset-0 backdrop-blur-md"
            style={{
              maskImage: 'linear-gradient(to left, black 25%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to left, black 25%, transparent 100%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#F7F5E4] via-[#F7F5E4]/75 to-transparent" />
        </div>

        {/* Seamless Zero-Jump Infinite Track */}
        <div
          className="animate-marquee"
          style={{ animationDuration: '56s' }}
        >
          <div className="flex shrink-0 items-stretch gap-6 pr-6">
            {reviews.map((item) => (
              <ReviewCard key={`track-a-${item.id}`} item={item} />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="flex shrink-0 items-stretch gap-6 pr-6"
          >
            {reviews.map((item) => (
              <ReviewCard key={`track-b-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
