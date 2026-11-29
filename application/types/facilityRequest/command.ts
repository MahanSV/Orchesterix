import { FacilityRequestStatus } from '#domain/enums/facilityRequest.ts';


export type createFacilityRequestCommand = {
  status?: FacilityRequestStatus;
  isActive?: boolean;
  staffAnswer?: string;
  userId: string;
  staffId?: string;
};

export type staffAnswerCommand = {
  id: string;
  staffAnswer?: string;
  staffId: string;
};

export type facilityRequestQuery = {
  userNationalId?: string;
  status?: FacilityRequestStatus;
  isActive?: boolean;
  page: number;
  limit: number;
  sortOrder: 'asc' | 'desc';
};