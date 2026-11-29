import { BankAccountDTO } from '#application/dto/BankAccountDTO.ts';
import { FacilityFieldDTO } from '#application/dto/FacilityFieldDTO.ts';
import { FacilityRequestDTO } from '#application/dto/FacilityRequestDTO.ts';


export interface BankAccountFacilityDTO {
  id: string;
  value: string;
  createdAt: Date;
  updatedAt: Date;
  bankAccountId: string;
  facilityFieldId: string;
  facilityRequestId: string;
  bankAccount?: BankAccountDTO;
  facilityField?: FacilityFieldDTO;
  facilityRequest?: FacilityRequestDTO;
}

export interface BankAccountFacilityFilterDTO {
  bankAccountFacilities: BankAccountFacilityDTO[];
  total: number;
  page: number;
  totalPages: number;
}