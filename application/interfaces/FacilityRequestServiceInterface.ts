import { FacilityRequestDTO } from '#application/dto/FacilityRequestDTO.ts';


export interface FacilityRequestServiceInterface {
  findById(id: string): Promise<FacilityRequestDTO>;
}