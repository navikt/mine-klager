import { isBefore } from 'date-fns';
import { ButtonLink } from '@/components/button-link';
import { InnsendingsytelseDialog } from '@/components/innsendingsytelse-dialog';
import { INSTANS } from '@/lib/dictionary';
import { isDeployedToProd } from '@/lib/environment';
import { getNavKlageUrl } from '@/lib/get-nav-klage-url';
import { KLANG_DOMAIN } from '@/lib/klang';
import { getInnsendingsytelserByIds } from '@/lib/kodeverk';
import type { MetricsContextData } from '@/lib/metrics';
import type { Sak } from '@/lib/types';
import { Language, type Translation } from '@/locales';

interface AppealProps {
  sak: Sak;
  lang: Language;
  context: MetricsContextData;
}

export const Appeal = async ({ sak, lang, context }: AppealProps) => {
  if (sak.innsendingsytelseIdList.length >= 2) {
    const ytelser = await getInnsendingsytelserByIds(sak.innsendingsytelseIdList, lang);

    const options = ytelser.map((ytelse) => ({
      id: ytelse.id,
      navn: ytelse.navn,
      href: getAppealLink(ytelse.id, sak.saksnummer, sak.finishedDate, lang),
    }));
    return (
      <InnsendingsytelseDialog
        lang={lang}
        triggerText={APPEAL_PRE_2027[lang]}
        options={options}
        eventName="send-anke"
        context={context}
        title={APPEAL_DIALOG_TITLE[lang]}
      />
    );
  }

  return (
    <ButtonLink
      variant="primary"
      href={getAppealLink(sak.innsendingsytelseIdList[0], sak.saksnummer, sak.finishedDate, lang)}
      openInNewTab
      eventName="send-anke"
      component="actions"
      context={context}
    >
      {isFinishedBefore2027(sak.finishedDate) ? APPEAL_PRE_2027[lang] : APPEAL_FROM_2027_OR_LATER[lang]}
    </ButtonLink>
  );
};

const getAppealLink = (
  innsendingsytelseId: string | undefined,
  saksnummmer: string,
  date: string | null,
  lang: Language,
) => {
  if (!isFinishedBefore2027(date)) {
    return 'https://trygderetten.no/';
  }

  if (innsendingsytelseId === undefined) {
    return getNavKlageUrl(lang);
  }

  return `${KLANG_DOMAIN}/${lang}/anke/${innsendingsytelseId}?saksnummer=${saksnummmer}`;
};

const APPEAL_PRE_2027: Translation = {
  [Language.NB]: `Send anke til ${INSTANS.klageinstans.nb}`,
  [Language.NN]: `Send anke til ${INSTANS.klageinstans.nn}`,
  [Language.EN]: `Send an appeal to ${INSTANS.klageinstans.en}`,
};

const APPEAL_FROM_2027_OR_LATER: Translation = {
  [Language.NB]: 'Send anke til Trygderetten',
  [Language.NN]: 'Send anke til Trygderetten',
  [Language.EN]: 'Send an appeal to the National Insurance Court ',
};

const APPEAL_DIALOG_TITLE: Translation = {
  [Language.NB]: 'Velg hva du vil anke på',
  [Language.NN]: 'Velg kva du vil anke på',
  [Language.EN]: 'Select what you want to appeal',
};

const JANUARY_1ST_2027 = new Date('2027-01-01');
const FAKE_JANUARY_1ST_2027 = new Date('2026-10-07');

const isFinishedBefore2027 = (date: string | null) => {
  if (date === null) {
    return false;
  }

  const finishedDate = new Date(date);

  return isDeployedToProd ? isBefore(finishedDate, JANUARY_1ST_2027) : isBefore(finishedDate, FAKE_JANUARY_1ST_2027);
};
