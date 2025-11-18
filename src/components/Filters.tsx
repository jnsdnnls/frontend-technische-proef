import type { Filters } from '../api/getJobListings';
import styles from './Filters.module.css';

function FiltersComponent({
  activeFilters,
  removeFilter,
  clearFilters,
}: {
  activeFilters: { key: keyof Filters; value: string }[];
  removeFilter: (key: keyof Filters, value: string) => void;
  clearFilters: () => void;
}) {
  return (
    <div className={styles.filters}>
      <div className={styles.activeFilters}>
        {activeFilters.map((filter, index) => (
          <span key={`${filter.key}-${filter.value}-${index}`} className={styles.filterTag}>
            {filter.value}
            <button className={styles.removeButton} onClick={() => removeFilter(filter.key, filter.value)}>
              x
            </button>
          </span>
        ))}
      </div>
      {activeFilters.length > 0 && (
        <button className={styles.clearFilters} onClick={clearFilters}>
          Clear Filters
        </button>
      )}
    </div>
  );
}

export default FiltersComponent;
