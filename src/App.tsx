import { useEffect, useState } from 'react';
import './App.css';
import JobListing from './components/JobListing';
import { getJobListings, type Filters } from './api/getJobListings';
import SkeletonLoader from './components/SkeletonLoader';
import FiltersComponent from './components/Filters';

export const App = () => {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState<Filters>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getJobListings(filters);
        setJobs(data as any[]);
      } catch (err) {
        console.error('Failed to fetch job listings:', err);
        setError('Failed to load job listings. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [filters]);

  const addFilter = (key: keyof Filters, value: string) => {
    setFilters((prevFilters) => {
      if (key === 'languages' || key === 'tools') {
        const currentValues = (prevFilters[key] || []) as string[];
        if (!currentValues.includes(value)) {
          return { ...prevFilters, [key]: [...currentValues, value] };
        }
      } else if (key === 'role' || key === 'level') {
        return { ...prevFilters, [key]: value };
      }
      return prevFilters;
    });
  };

  const removeFilter = (key: keyof Filters, value: string) => {
    console.log('Removing filter:', key, value);
    setFilters((prevFilters) => {
      if (key === 'languages' || key === 'tools') {
        const currentValues = (prevFilters[key] || []) as string[];
        return { ...prevFilters, [key]: currentValues.filter((v) => v !== value) };
      } else if (key === 'role' || key === 'level') {
        const { [key]: _, ...rest } = prevFilters;
        return rest;
      }
      return prevFilters;
    });
  };

  const clearFilters = () => {
    setFilters({});
  };

  const activeFilters = Object.entries(filters).flatMap(([key, value]) => {
    if (!value) return [];

    if (Array.isArray(value)) {
      return value.map((v) => ({ key: key as keyof Filters, value: v }));
    } else {
      return [{ key: key as keyof Filters, value: value as string }];
    }
  });

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div className="App">
      {activeFilters.length > 0 && (
        <FiltersComponent activeFilters={activeFilters} removeFilter={removeFilter} clearFilters={clearFilters} />
      )}
      {loading ? <SkeletonLoader /> : <JobListing jobs={jobs} addFilter={addFilter} />}
    </div>
  );
};
