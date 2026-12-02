import { FacilityRequestStatus } from '#domain/enums/facilityRequest.ts';
import { UserDTO } from '#application/dto/UserDTO.ts';
import { StaffDTO } from '#application/dto/StaffDTO.ts';
import { BankAccountFacilityDTO } from '#application/dto/BankAccountFacilityDTO.ts';

export interface FacilityRequestDTO {
  id: string;
  status: FacilityRequestStatus;
  isActive: boolean;
  staffAnswer?: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  staffId?: string;
  user?: UserDTO;
  staff?: StaffDTO;
  bankAccountFacilities?: BankAccountFacilityDTO[];
}

export interface FacilityRequestWithTemplateDTO {
  id: string;
  status: FacilityRequestStatus;
  isActive: boolean;
  staffAnswer?: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  staffId?: string;
  user?: UserDTO;
  staff?: StaffDTO;

  facilityTemplate: {
    id: string;
    value: string;
    key: string;
    order: number;
    createdAt: Date;
    updatedAt: Date;
    facilitiesCategoryId: string;

    facilityData: {
      facilityField?: {
        id: string;
        value: string;
        facilityTemplateId: string;
      };

      bankAccountFacility: {
        id: string;
        value: string;
        createdAt: Date;
        updatedAt: Date;
        bankAccountId: string;
        facilityFieldId: string;
        facilityRequestId: string;
      };
    }[];
  };
}