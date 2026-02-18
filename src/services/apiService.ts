import type { Candidate, JobPosition } from '../types/api';

const BASE_URL = 'https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net';

export const apiService = {
  getCandidateByEmail: async (email: string): Promise<Candidate> => {
    const response = await fetch(`${BASE_URL}/api/candidate/get-by-email?email=${email}`);
    if (!response.ok) throw new Error(`Candidate not found`);
    return response.json();
  },

  getPositions: async (): Promise<JobPosition[]> => {
    const response = await fetch(`${BASE_URL}/api/jobs/get-list`);
    if (!response.ok) throw new Error(`Could not load job positions`);
    return response.json();
  },

  applyToJob: async (payload: any): Promise<{ ok: boolean }> => {
    const url = `${BASE_URL}/api/candidate/apply-to-job`;
    
    const body = {
      uuid: String(payload.uuid),
      jobId: String(payload.jobId),
      candidateId: String(payload.candidateId),
      applicationId: String(payload.applicationId),
      repoUrl: String(payload.repoUrl).trim()
    };

    console.log("DATA SENT:", body);

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("Detail Error:", data);
      throw new Error(data.message || "Body Error");
    }
    return data;
  }
};