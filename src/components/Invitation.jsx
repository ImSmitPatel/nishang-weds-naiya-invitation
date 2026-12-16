import { Reveal } from './ui.jsx';
import { Danda, Divider, Toran, OrnateCard } from './Ornaments.jsx';
import { Icon } from './ui.jsx';
import FitLine from './FitLine.jsx';
import config from '../config.js';

export default function Invitation({ t, lang, guestName }) {
  const greeting = guestName ? (
    <>
      <span className="block font-heading text-2xl sm:text-3xl text-gold-dark tracking-wide">{t.invite.dear}</span>
      <FitLine className="font-display font-medium text-burgundy text-3xl sm:text-5xl leading-tight mt-2 -mx-2 sm:mx-0" lang="en">
        {guestName}
      </FitLine>
    </>
  ) : (
    <span className="block font-display font-medium text-burgundy text-3xl sm:text-5xl leading-tight">{t.invite.generic}</span>
  );

  return (
    <section id="invitation" className="relative bg-beige px-5 pb-20 sm:pb-28">
      <Toran className="text-gold/80 -mx-5" />
      <div className="max-w-3xl mx-auto pt-12 sm:pt-16 text-center">
        <Reveal>
          <h1 className="sr-only">Nishang weds Naiya – Wedding Invitation</h1>
          <p className="min-h-[1em]">{greeting}</p>
        </Reveal>

        <Reveal delay={0.15} className="mt-6">
          <Divider />
          {/^\|\|.*\|\|$/.test(t.invite.intro.trim()) ? (
            // "|| … ||" in the text → drawn as one pair of tall dandas spanning all lines
            <p className="flex items-stretch justify-center gap-3 sm:gap-4 font-body text-lg sm:text-xl text-brown/85 mt-5 max-w-xl mx-auto leading-relaxed">
              <Danda />
              <span className="py-1">{t.invite.intro.trim().replace(/^\|\|\s*|\s*\|\|$/g, '')}</span>
              <Danda flip />
            </p>
          ) : (
            <p className="font-body text-lg sm:text-xl text-brown/85 mt-5 max-w-xl mx-auto leading-relaxed">
              {t.invite.intro}
            </p>
          )}
          {lang === 'en' ? (
            <img
              src="/logo-line-dark.png"
              alt={t.invite.couple}
              className="block mx-auto mt-4 w-[70%] max-w-[19rem] h-auto"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <img
              src="/couple-gu.webp"
              alt={t.invite.couple}
              className="block mx-auto mt-5 w-[78%] max-w-[22rem] h-auto"
              loading="lazy"
              decoding="async"
            />
          )}
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <h2 className="font-heading uppercase tracking-[0.3em] text-base sm:text-lg text-gold-dark">{t.invite.invitedBy}</h2>
        </Reveal>

        <div className="mt-8 grid gap-9 sm:gap-6 sm:grid-cols-2">
          {t.invite.hosts.map((h, i) => (
            <Reveal
              key={h.name}
              delay={0.1 + i * 0.12}
              className={h.elder ? 'sm:col-span-2 sm:w-[calc(50%-0.75rem)] sm:mx-auto' : ''}
            >
              <OrnateCard className="h-full px-8 py-9">
                <p className="font-heading text-xl sm:text-2xl font-semibold text-burgundy">{h.name}</p>
                <p className="font-body text-lg text-brown mt-1">{h.spouse}</p>
                {h.family && <p className="font-body text-lg text-brown mt-0.5">{h.family}</p>}
                {h.place && <p className="font-body text-brown/70 mt-3">{h.place}</p>}
                {h.phone && (
                  <a
                    href={`tel:+91${h.phone}`}
                    className="inline-flex items-center gap-1.5 mt-2 font-body text-burgundy hover:text-burgundy-light underline-offset-4 hover:underline"
                  >
                    {Icon.phone}
                    <span lang="en">{t.invite.mobile} {h.phone}</span>
                  </a>
                )}
              </OrnateCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <h3 className="font-heading uppercase tracking-[0.3em] text-base sm:text-lg text-gold-dark">{t.invite.familyAddressTitle}</h3>
          <p className="font-body text-lg text-brown mt-3 leading-relaxed">
            {t.invite.familyAddress.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 text-center">
          <h3 className="font-heading uppercase tracking-[0.3em] text-base sm:text-lg text-gold-dark">{t.invite.wishesTitle}</h3>
          <ul className="mt-5 flex justify-center gap-3 sm:gap-5">
            {config.sponsors.map((s) => (
              <li
                key={s.name}
                className="flex-1 max-w-[11rem] aspect-[5/4] flex items-center justify-center bg-ivory rounded-2xl border border-gold/40 shadow-card p-3 sm:p-4"
              >
                <img src={s.logo} alt={s.name} title={s.name} className="max-w-full max-h-full object-contain" loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
