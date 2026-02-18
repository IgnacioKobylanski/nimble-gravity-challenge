export interface Candidate {
  uuid: string;
  candidateId: string;
  applicationId: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface JobPosition {
  id: string;
  title: string;
}

export interface ApplicationResponse {
  ok: boolean;
  message?: string;
}