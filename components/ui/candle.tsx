"use client";

const candleSizes = [
  { body: "h-10 w-5", flame: "bottom-[36px]", wick: "bottom-[34px]" },
  { body: "h-12 w-6", flame: "bottom-[44px]", wick: "bottom-[42px]" },
  { body: "h-9 w-5", flame: "bottom-[32px]", wick: "bottom-[30px]" },
  { body: "h-14 w-7", flame: "bottom-[52px]", wick: "bottom-[50px]" },
  { body: "h-11 w-6", flame: "bottom-[40px]", wick: "bottom-[38px]" },
  { body: "h-13 w-5", flame: "bottom-[48px]", wick: "bottom-[46px]" },
  { body: "h-10 w-7", flame: "bottom-[36px]", wick: "bottom-[34px]" },
  { body: "h-12 w-4", flame: "bottom-[44px]", wick: "bottom-[42px]" },
  { body: "h-14 w-6", flame: "bottom-[52px]", wick: "bottom-[50px]" },
  { body: "h-9 w-6", flame: "bottom-[32px]", wick: "bottom-[30px]" },
] as const;

export function MemorialCandle({ yearOfDeath }: { yearOfDeath: number }) {
  const candleCount = Math.min(
    10,
    Math.max(1, new Date().getFullYear() - yearOfDeath),
  );

  return (
    <div
      className="mx-auto my-4 flex max-w-90 flex-wrap items-end justify-center gap-x-1 gap-y-2"
      role="img"
      aria-label={`${candleCount} ${
        candleCount === 1 ? "vela encendida" : "velas encendidas"
      } en memoria`}
    >
      {Array.from({ length: candleCount }, (_, index) => {
        const size = candleSizes[index % candleSizes.length];

        return (
          <div
            key={index}
            aria-hidden="true"
            className="relative flex h-20 w-8 items-end justify-center"
          >
            <div
              className="candle-glow absolute bottom-3 h-10 w-10 rounded-full bg-amber-300/10 blur-xl"
              style={{ animationDelay: `${index * 350}ms` }}
            />
            <div
              className={`candle-flame absolute ${size.flame} z-20 h-5 w-2 origin-bottom rounded-full rounded-t-full bg-linear-to-t from-orange-500 via-amber-300 to-yellow-100 blur-[0.5px]`}
              style={{ animationDelay: `${index * 350}ms` }}
            />
            <div
              className={`absolute ${size.wick} z-10 h-1.5 w-0.5 rounded-full bg-neutral-700`}
            />
            <div
              className={`relative z-10 overflow-hidden rounded-t-sm rounded-b-md bg-linear-to-r from-stone-300 via-[#F5EBDD] to-stone-300 shadow-md ${size.body}`}
            >
              <div className="absolute left-1 top-0 h-full w-0.5 bg-white/30 blur-[2px]" />
              <div className="absolute inset-x-0 top-0 h-1 rounded-full bg-white/50" />
            </div>
            <div className="absolute -bottom-0.5 h-1 w-8 rounded-[50%] bg-stone-400/20 blur-sm" />
          </div>
        );
      })}

      <style jsx>{`
        .candle-glow {
          animation: ignite 900ms ease-out both;
        }

        .candle-flame {
          animation: ignite 700ms ease-out both, flicker 2s ease-in-out infinite;
        }

        @keyframes ignite {
          from {
            opacity: 0;
            filter: blur(4px) brightness(0.3);
          }
          to {
            opacity: 1;
            filter: blur(0.5px) brightness(1);
          }
        }

        @keyframes flicker {
          0%, 100% {
            transform: rotate(-3deg) scale(1);
          }
          50% {
            transform: rotate(3deg) scale(0.92, 1.06);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .candle-flame,
          .candle-glow {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
