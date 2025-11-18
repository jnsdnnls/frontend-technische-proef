import React from 'react';
import styles from './SkeletonLoader.module.css';

export const SkeletonLoader: React.FC = () => (
  <div className={styles.skeletonContainer}>
    {[...Array(5)].map((_, index) => (
      <div key={index} className={styles.skeletonCard}>
        <div className={styles.skeletonLogo}></div>

        <div className={styles.skeletonContent}>
          <div className={`${styles.skeletonLine} ${styles.skeletonLinePrimary}`}></div>

          <div className={styles.skeletonLine}></div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <div className={styles.skeletonTag} style={{ width: '60px' }}></div>
            <div className={styles.skeletonTag} style={{ width: '80px' }}></div>
            <div className={styles.skeletonTag} style={{ width: '90px' }}></div>
          </div>
        </div>

        <div className={styles.skeletonTags}>
          <div className={styles.skeletonTag}></div>
          <div className={styles.skeletonTag}></div>
        </div>
      </div>
    ))}
  </div>
);

export default SkeletonLoader;
