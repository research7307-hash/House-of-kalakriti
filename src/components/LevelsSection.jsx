import { LEARNING_LEVELS } from '../data/siteData';

export default function LevelsSection() {
  return (
    <section id="levels" className="bg-[#FAF8F5] text-[#1A1A1A] py-20 sm:py-24 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
            Structured Progression
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1A1A1A] mt-2">
            Step-by-Step Learning For All Levels
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4E4841] leading-relaxed">
            Whether you’ve never danced a beat or want to polish stage choreography, every private session adapts to you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEARNING_LEVELS.map((level) => (
            <article
              key={level.badge}
              className={`${level.cardBg} ${level.textColor} rounded-2xl p-7 sm:p-8 flex flex-col justify-between shadow-sm border border-black/5 transition-transform duration-300 hover:-translate-y-1`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span
                    className={`inline-block rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] ${level.badgeClass}`}
                  >
                    {level.badge}
                  </span>
                  <span className={`font-serif text-xl font-semibold ${level.accentColor}`}>
                    {level.stepNumber}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold leading-snug">
                  {level.title}
                </h3>
                <p className={`mt-3 text-sm sm:text-[15px] leading-relaxed ${level.mutedColor}`}>
                  {level.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
