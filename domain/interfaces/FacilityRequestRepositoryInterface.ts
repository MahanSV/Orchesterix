import FacilityRequest from '#models/FacilityRequest.ts';


export interface FacilityRequestRepositoryInterface {
  findById(id: string): Promise<FacilityRequest | null>;
}