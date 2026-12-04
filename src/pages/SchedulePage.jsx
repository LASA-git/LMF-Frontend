import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../constants/contact';
import { getContent } from '../content';
import ScheduleFrame from './ScheduleFrame';

function healowSrc(lang) {
  const locale = lang === 'es' ? 'es' : 'en';
  return `${CONTACT.healowBookingUrl}&locale=${locale}`;
}

export default function SchedulePage({ lang }) {
  const content = getContent(lang);
  const page = content.schedulePage;
  const src = healowSrc(lang);

  useEffect(() => {
    document.documentElement.classList.add('healow-embed');
    return () => document.documentElement.classList.remove('healow-embed');
  }, []);

  return (
    <ScheduleFrame content={content} title={page.title} wide>
      {page.intro ? (
        <p className="reading-copy mb-4 text-base text-lasa-600 sm:mb-5 sm:text-lg">{page.intro}</p>
      ) : null}
      <div className="overflow-hidden rounded-3xl border border-lasa-200 bg-white shadow-[0_20px_40px_-32px_rgba(0,36,108,0.4)]">
        <iframe
          title={page.widgetTitle}
          src={src}
          className="h-[58rem] w-full border-0 sm:h-[64rem] lg:h-[70rem]"
          allow="geolocation; payment; fullscreen"
        />
      </div>
      <p className="mt-4 text-sm text-lasa-500">
        <a href={src} target="_blank" rel="noreferrer" className="font-semibold text-lasa-700 hover:underline">
          {page.openWidget}
        </a>
      </p>
      <Link
        to={content.paths.clinic}
        className="mt-10 inline-flex items-center rounded-full border border-lasa-200 bg-white px-6 py-3 text-sm font-semibold uppercase tracking-widest text-lasa-600 transition hover:bg-lasa-50"
      >
        {page.back}
      </Link>
    </ScheduleFrame>
  );
}
