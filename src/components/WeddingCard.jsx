import { Reveal } from './ui.jsx';
import { Corners, Danda, Divider } from './Ornaments.jsx';

/**
 * Name artwork in the same script as the couple's logo; the translated name is the alt text.
 * `person.nameAfterLines` puts that person's family lines first, so they lead into the name.
 */
function Person({ person, nameSrc }) {
  const namesAfter = !!person.nameAfterLines;
  const name = <img src={nameSrc} alt={person.name} className="h-16 sm:h-20 w-auto mx-auto" loading="lazy" decoding="async" />;
  const lines = <FamilyLines lines={person.lines} className={namesAfter ? 'mb-3' : 'mt-3'} />;
  return <div>{namesAfter ? <>{lines}{name}</> : <>{name}{lines}</>}</div>;
}

function FamilyLines({ lines, className = '', size = 'text-base sm:text-lg' }) {
  return (
    <div className={`font-body ${size} text-brown/85 leading-relaxed space-y-0.5 ${className}`}>
      {lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
    </div>
  );
}

/** Styled like the printed card: ivory sheet, double gold border, ornamental corners. */
export default function WeddingCard({ t }) {
  const w = t.wedding;
  return (
    <section id="wedding" className="relative bg-beige px-4 sm:px-5 pt-4 sm:pt-6 pb-20 sm:pb-28">
      <Reveal y={40} className="max-w-2xl mx-auto">
        <article className="relative bg-ivory shadow-card px-6 sm:px-14 py-14 sm:py-16 text-center bg-[radial-gradient(ellipse_at_top,rgba(182,154,101,.10),transparent_60%)]">
          <div className="absolute inset-2.5 border-2 border-gold/70 pointer-events-none" />
          <div className="absolute inset-[18px] border border-gold/40 pointer-events-none" />
          <Corners size="w-12 h-12 sm:w-16 sm:h-16" inset="m-5 sm:m-6" className="text-gold" />

          <img src="/umiya-gold.png" alt="" aria-hidden="true" className="h-28 sm:h-32 w-auto mx-auto" loading="lazy" decoding="async" />
          {w.introDanda ? (
            /* shlok framed by the same tall dandas as the invitation intro */
            <p className="flex items-stretch justify-center gap-2 sm:gap-4 font-heading italic font-semibold text-[clamp(0.8rem,4vw,1.125rem)] sm:text-xl text-brown/90 leading-relaxed mt-5 whitespace-nowrap">
              <Danda />
              <span className="py-1">
                {w.intro.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
              <Danda flip />
            </p>
          ) : (
            <p className="font-heading italic text-lg sm:text-xl text-brown/90 leading-relaxed mt-5">
              {w.intro.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </p>
          )}

          <Divider className="text-gold mt-7" width="w-44" />

          <div className="mt-6">
            {w.coupleArt ? (
              /* Gujarati: the couple's own lettering, one image, between the two families */
              <>
                <FamilyLines lines={w.groom.lines} className="mb-3" size="text-sm sm:text-base" />
                <img src={w.coupleArt} alt={`${w.groom.name} ${w.with} ${w.bride.name}`} className="block mx-auto w-[78%] max-w-[22rem] h-auto" loading="lazy" decoding="async" />
                <FamilyLines lines={w.bride.lines} className="mt-3" size="text-sm sm:text-base" />
              </>
            ) : (
              <>
                <Person person={w.groom} nameSrc="/name-nishang.png" />
                <p className="font-heading italic text-xl sm:text-2xl text-gold-dark my-5">{w.with}</p>
                <Person person={w.bride} nameSrc="/name-naiya.png" />
              </>
            )}
          </div>

          <Divider className="text-gold mt-8" width="w-44" />

          <p className="font-heading text-xl sm:text-2xl font-semibold text-burgundy mt-6">{w.date}</p>

          <p className="font-body italic text-base sm:text-lg text-brown/85 leading-relaxed mt-6 max-w-md mx-auto">
            {w.closing.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>

          <p className="font-heading uppercase tracking-[0.35em] text-xs sm:text-sm [html[lang=gu]_&]:text-base sm:[html[lang=gu]_&]:text-lg text-gold-dark mt-8">{w.wishesTitle}</p>
          <p className="font-heading text-lg sm:text-xl font-semibold text-burgundy mt-2">{w.family}</p>
        </article>
      </Reveal>
    </section>
  );
}
