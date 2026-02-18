import { useState } from 'react';
import type { JobPosition } from '../../types/api';

interface Props {
  positions: JobPosition[];
  onSelect: (jobId: any, repoUrl: string) => void;
}

export const PositionsList = ({ positions, onSelect }: Props) => {
  const [urls, setUrls] = useState<Record<string, string>>({});

  return (
    <ul>
      {positions.map((job) => (
        <li key={job.id} style={{ marginBottom: '15px', listStyle: 'none' }}>
          <div><strong>{job.title}</strong> (ID: {job.id})</div>
          <input
            type="text"
            placeholder="GitHub Repo URL"
            value={urls[job.id] || ''}
            onChange={(e) => setUrls({...urls, [job.id]: e.target.value})}
            style={{ marginRight: '10px', width: '250px' }}
          />
          <button onClick={() => onSelect(job.id, urls[job.id] || '')}>
            Apply
          </button>
        </li>
      ))}
    </ul>
  );
};