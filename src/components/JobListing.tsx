import JobItem from './JobItem';
import style from './JobListing.module.css';

function JobListing({ jobs, addFilter }: { jobs: any[]; addFilter: (key: string, value: string) => void }) {
  return (
    <div className={style.jobListing}>
      {jobs.map((job) => (
        <JobItem key={job.id} job={job} addFilter={addFilter} />
      ))}
    </div>
  );
}

export default JobListing;
