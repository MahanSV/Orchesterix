import { FacilityRequestStatus } from '#domain/enums/facilityRequest.ts';


export type createFacilityRequestCommand = {
  status?: FacilityRequestStatus;
  isActive?: boolean;
  staffAnswer?: string;
  userId: string;
  staffId?: string;
};