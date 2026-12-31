import type { CSSProperties } from 'react';
import { MEDIA } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { Motes } from './Motes';

const step = (i: number): CSSProperties => ({ '--i': i } as CSSProperties);

interface PersonBlockProps {
  full: string;
  relation: string;
  parents: [string, string];
  start: number;
}

function PersonCard({ full, relation, parents, start }: PersonBlockProps) {
  return (
    <div className="fcard-person">
      <h3 className="fcard-name fx" style={step(start + 1)}>
        {full}
      </h3>
      <p className="fcard-of fx" style={step(start + 2)}>
        {relation}
      </p>
      <p className="fcard-parents fx" style={step(start + 3)}>
        {parents.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
    </div>
  );
}

export function OurFamilies() {
  const { copy } = useLanguage();

  return (
    <section className="families-card-section" id="message" aria-labelledby="guest-title">
      <img
        className="fcs-art"
        src={MEDIA.familiesBg}
        alt=""
        width="841"
        height="1870"
        loading="lazy"
        decoding="async"
      />
      <span className="fcs-shade" aria-hidden="true" />
      <div className="fcs-content">
        <header className="fcs-heading">
          <p className="fcs-kicker fx" style={step(0)}>
            {copy.familiesKicker}
          </p>
          <h2 id="guest-title" className="fcs-title fx" style={step(1)}>
            {copy.familiesTitle}
          </h2>
          <span className="fcs-rule fx" style={step(2)} aria-hidden="true">
            <i />✦<i />
          </span>
          <p className="fcs-sub fx" style={step(3)}>
            {copy.familiesSub}
          </p>
        </header>

        <article className="fcard" aria-label="Family details">
          <p className="fcard-kicker fcard-kicker-blessing fx" style={step(5)}>
            <span>{copy.blessingsLine1}</span>
            <span>{copy.blessingsLine2}</span>
          </p>
          <p className="fcard-elders fx" style={step(6)}>
            <span>{copy.elders[0]}</span>
            <span>{copy.elders[1]}</span>
          </p>
          <span className="fcard-rule fx" style={step(7)} aria-hidden="true">
            <i />✦<i />
          </span>
          <p className="fcard-invite fx" style={step(8)}>
            {copy.inviteSentence}
          </p>
          <PersonCard {...copy.couple.groom} start={9} />
          <p className="fcard-amp fx" style={step(13)} aria-label="with">
            <i />
            <b aria-hidden="true">&amp;</b>
            <i />
          </p>
          <PersonCard {...copy.couple.bride} start={14} />
        </article>
      </div>
      <Motes count={8} tone="warm" />
    </section>
  );
}
