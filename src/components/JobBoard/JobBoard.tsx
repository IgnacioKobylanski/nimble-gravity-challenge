import { useEffect, useState } from 'react';
import { apiService } from '../../services/apiService';
import { PositionsList } from '../PositionsList/PositionsList';
import type { JobPosition, Candidate } from '../../types/api';

export const JobBoard = () => {
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [positions, setPositions] = useState<JobPosition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const email = '';//NOTE: Email is removed to avoid spam
        const [candidateData, positionsData] = await Promise.all([
          apiService.getCandidateByEmail(email),
          apiService.getPositions()
        ]);
        setCandidate(candidateData);
        setPositions(positionsData);
      } catch (err) {
        console.error("Initial fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleApply = async (jobId: any, repoUrl: string) => {
    if (!candidate) return;

    try {
      const response = await apiService.applyToJob({
        uuid: candidate.uuid,
        jobId: jobId,
        candidateId: candidate.candidateId,
        applicationId: candidate.applicationId,
        repoUrl: repoUrl
      });

      if (response.ok) alert("Application sent successfully!.");
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px' }}>
      {candidate && <h2>Hello {candidate.firstName}, select your position:</h2>}
      <PositionsList positions={positions} onSelect={handleApply} />
    </div>
  );
};