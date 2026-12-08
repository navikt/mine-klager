import { BodyShort, Heading, InfoCard } from '@navikt/ds-react';
import { InfoCardContent } from '@navikt/ds-react/InfoCard';
import { INSTANS } from '@/lib/dictionary';
import { Language, type Translation } from '@/locales';

interface DisclaimerProps {
  lang: Language;
  className?: string;
}

export const Disclaimer = ({ lang, className }: DisclaimerProps) => (
  <InfoCard data-color="info" className={className}>
    <InfoCardContent>
      <BodyShort spacing>{FIRST_LINE[lang]}</BodyShort>
      <BodyShort spacing>{SECOND_LINE[lang]}</BodyShort>

      <Heading size="xsmall">{THIRD_LINE[lang]}</Heading>
      <BodyShort spacing>{FOURTH_LINE[lang]}</BodyShort>
      <BodyShort spacing>{FIFTH_LINE[lang]}</BodyShort>
    </InfoCardContent>
  </InfoCard>
);

const FIRST_LINE: Translation = {
  [Language.NB]: `Her ser du sakene dine som er hos ${INSTANS.klageinstans.nb}.`,
  [Language.NN]: `Her ser du sakene dine som er hos ${INSTANS.klageinstans.nn}.`,
  [Language.EN]: `Here you can see your cases that are with ${INSTANS.klageinstans.en}.`,
};

const SECOND_LINE: Translation = {
  [Language.NB]: `Klagen din behandles først av Nav-enheten som gjorde vedtaket du klager på. Saken blir synlig her når den er sendt videre til ${INSTANS.klageinstans.nb}. Du kan foreløpig ikke se saker om lønnsgaranti eller bidrag på denne siden.`,
  [Language.NN]: `Klaga di blir fyrst behandla av Nav-eininga som gjorde vedtaket du klagar på. Saka blir synleg her når ho er send vidare til ${INSTANS.klageinstans.nn}. Du kan førebels ikkje sjå saker om lønnsgaranti eller bidrag på denne sida.`,
  [Language.EN]: `Your complaint will first be processed by the Nav unit that made the decision you are complaining about. The case becomes visible once it has been forwarded to the ${INSTANS.klageinstans.en}. You cannot yet see cases about wage guarantee or support (bidrag) on this page.`,
};

const THIRD_LINE: Translation = {
  [Language.NB]: 'Ny ordning for ankesaker fra 1. januar 2027',
  [Language.NN]: 'Ny ordning for ankesaker frå 1. januar 2027',
  [Language.EN]: 'New arrangement for appeals from January 1st 2027',
};

const FOURTH_LINE: Translation = {
  [Language.NB]: `Anke på vedtak fra ${INSTANS.klageinstans.nb} datert 1. januar 2027 eller senere, vises ikke her fordi de etter lovendring 1. januar 2027 skal behandles hos Trygderetten.`,
  [Language.NN]: `Anker på vedtak frå ${INSTANS.klageinstans.nn} datert 1. januar 2027 eller seinare blir ikkje viste her, fordi dei etter lovendringa 1. januar 2027 skal behandlast hos ${INSTANS.trygderetten.nn}.`,
  [Language.EN]: `Appeals against decisions from the ${INSTANS.klageinstans.en} dated January 1st 2027 or later are not shown here, because after the legislative change on January 1st 2027, they will be handled by the ${INSTANS.trygderetten.en}.`,
};

const FIFTH_LINE: Translation = {
  [Language.NB]: `Anke på vedtak fra ${INSTANS.klageinstans.nb} datert til og med 31. desember 2026, vil fortsatt vises på denne siden.`,
  [Language.NN]: `Anker på vedtak frå ${INSTANS.klageinstans.nn} datert til og med 31. desember 2026 blir framleis viste på denne sida.`,
  [Language.EN]: `Appeals against decisions from ${INSTANS.klageinstans.en} dated up to and including December 31st 2026 will still be shown on this page.`,
};
