import { Link } from 'react-router-dom';
import { getContent } from '../content';
import ScheduleFrame from './ScheduleFrame';

export default function SchedulePage({ lang }) {
  const content = getContent(lang);
  const page = content.schedulePage;

  return (
    <ScheduleFrame content={content} title={page.title} wide>
      {page.intro ? (
        <p className="reading-copy mb-4 text-base text-lasa-600 sm:mb-5 sm:text-lg">{page.intro}</p>
      ) : null}
      <Link
        to={content.paths.clinic}
        className="mt-10 inline-flex items-center rounded-full border border-lasa-200 bg-white px-6 py-3 text-sm font-semibold uppercase tracking-widest text-lasa-600 transition hover:bg-lasa-50"
      >
        {page.back}
      </Link>
    </ScheduleFrame>
  );
}
