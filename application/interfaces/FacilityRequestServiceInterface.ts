import { FacilityRequestDTO } from '#application/dto/FacilityRequestDTO.ts';
import {
  createFacilityRequestCommand,
  facilityRequestQuery,
  staffAnswerCommand,
} from '#application/types/facilityRequest/command.ts';
import { FacilityRequestStatus } from '#domain/enums/facilityRequest.ts';


export interface FacilityRequestServiceInterface {
  findById(id: string): Promise<FacilityRequestDTO>;
  create(command: createFacilityRequestCommand): Promise<FacilityRequestDTO>;
  staffAnswer(command: staffAnswerCommand): Promise<FacilityRequestDTO>;
  deActiveFacilityRequest(id: string): Promise<FacilityRequestDTO>;
  changeRequestStatusByAdmin(id: string, status: FacilityRequestStatus): Promise<FacilityRequestDTO>;
  getAllFacilityRequestWithFilter(query: facilityRequestQuery): Promise<{
    facilityRequests: FacilityRequestDTO[],
    total: number,
    page: number,
    totalPages: number,
  }>;
  deleteRequestAndBankAccountFacility(id: string): Promise<void>
}