import FacilityRequest from '#models/FacilityRequest.ts';
import { FacilityRequestStatus } from '#domain/enums/facilityRequest.ts';
import { facilityRequestQuery } from '#application/types/facilityRequest/command.ts';


export interface FacilityRequestRepositoryInterface {
  findById(id: string): Promise<FacilityRequest | null>;
  checkExist(id: string): Promise<FacilityRequest | null>;
  checkExistAndIsActive(id: string): Promise<FacilityRequest | null>;
  create(entity: FacilityRequest): Promise<FacilityRequest>;
  update(entity: FacilityRequest): Promise<FacilityRequest>;
  deActiveFacilityRequest(id: string): Promise<FacilityRequest>;
  changeStatus(id: string, status: FacilityRequestStatus): Promise<FacilityRequest>;
  getAllFacilityRequestWithFilter(query: facilityRequestQuery): Promise<{
    facilityRequests: FacilityRequest[],
    total: number,
    page: number,
    totalPages: number,
  }>;
  deleteRequestAndBankAccountFacility(id: string): Promise<void>
}