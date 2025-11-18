import style from './JobItem.module.css';

function JobItem({ job, addFilter }: { job: any; addFilter: (key: string, value: string) => void }) {
  return (
    <div key={job.id} className={style.jobItem + (job.featured ? ` ${style.featured}` : '')}>
      <div className={style.left}>
        <div>
          <img src={job.logo} alt={`${job.company} logo`} />
        </div>
        <div className={style.jobInfo}>
          <div className={style.companyInfo}>
            <span className={style.company}>{job.company}</span>
            {job.new && <span className={style.newBadge}>NEW!</span>}
            {job.featured && <span className={style.featuredBadge}>FEATURED</span>}
          </div>

          <h1>{job.position}</h1>
          <div className={style.details}>
            <span>{job.postedAt}</span>
            <span>•</span>
            <span>{job.contract}</span>
            <span>•</span>
            <span>{job.location}</span>
          </div>
        </div>
      </div>
      <div className={style.tags}>
        {job.languages.map((lang) => (
          <span className={style.tag} key={lang} onClick={() => addFilter('languages', lang)}>
            {lang}
          </span>
        ))}
        {job.tools.map((tool) => (
          <span className={style.tag} key={tool} onClick={() => addFilter('tools', tool)}>
            {tool}
          </span>
        ))}
        <span className={style.tag} onClick={() => addFilter('role', job.role)}>
          {job.role}
        </span>
        <span className={style.tag} onClick={() => addFilter('level', job.level)}>
          {job.level}
        </span>
      </div>
    </div>
  );
}

export default JobItem;
