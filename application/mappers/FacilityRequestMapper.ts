import FacilityRequest from '#models/FacilityRequest.ts';
import { FacilityRequestDTO, FacilityRequestWithTemplateDTO } from '#application/dto/FacilityRequestDTO.ts';
import { UserMapper } from '#application/mappers/UserMapper.ts';
import { StaffMapper } from '#application/mappers/StaffMapper.ts';
import { BankAccountFacilityMapper } from '#application/mappers/BankAccountFacilityMapper.ts';


export class FacilityRequestMapper {
  /**
   * Maps a domain entity to a DTO
   */
  public static toDTO(entity: FacilityRequest): FacilityRequestDTO {
    return {
      id: entity.id,
      status: entity.status,
      isActive: entity.isActive,
      staffAnswer: entity.staffAnswer ?? undefined,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      userId: entity.userId,
      staffId: entity.staffId,
      user: entity.user ? UserMapper.toDTO(entity.user) : undefined,
      staff: entity.staff ? StaffMapper.toDTO(entity.staff) : undefined,
      bankAccountFacilities: entity.bankAccountFacilities ? BankAccountFacilityMapper.toDTOList(entity.bankAccountFacilities) : undefined,
    };
  };

  public static toDTOWithGroupedFacilityData(entity: FacilityRequest): FacilityRequestWithTemplateDTO {
    const facilityTemplate = entity?.bankAccountFacilities?.[0]?.facilityField?.facilityTemplate;

    if (!facilityTemplate) throw new Error('No facility template found.');

    const allFacilitiesUseSameTemplate = entity?.bankAccountFacilities?.every(
      bankAccountFacility => bankAccountFacility?.facilityField?.facilityTemplate?.id === facilityTemplate.id
    );

    if (!allFacilitiesUseSameTemplate) throw new Error('Bank Account Facilities not found.');

    const facilityData = (entity.bankAccountFacilities ?? []).map(bankAccountFacility => {
      const {
        id,
        value,
        createdAt,
        updatedAt,
        bankAccountId,
        facilityFieldId,
        facilityRequestId,
        facilityField
      } = bankAccountFacility;

      return {
        facilityField: facilityField ? {
          id: facilityField.id,
          value: facilityField.value,
          facilityTemplateId: facilityField.facilityTemplateId
        } : undefined,

        bankAccountFacility: {
          id,
          value,
          createdAt,
          updatedAt,
          bankAccountId,
          facilityFieldId,
          facilityRequestId
        }
      };
    });

    const facilityTemplateDTO = {
      id: facilityTemplate.id,
      value: facilityTemplate.value,
      key: facilityTemplate.key,
      order: facilityTemplate.order,
      createdAt: facilityTemplate.createdAt,
      updatedAt: facilityTemplate.updatedAt,
      facilitiesCategoryId: facilityTemplate.facilitiesCategoryId,
      facilityData
    };

    return {
      id: entity.id,
      status: entity.status,
      isActive: entity.isActive,
      staffAnswer: entity.staffAnswer ?? undefined,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      userId: entity.userId,
      staffId: entity.staffId,
      user: entity.user ? UserMapper.toDTO(entity.user) : undefined,
      staff: entity.staff ? StaffMapper.toDTO(entity.staff) : undefined,
      facilityTemplate: facilityTemplateDTO
    };
  };

  public static toDTOList(entities: FacilityRequest[]): FacilityRequestDTO[] {
    return entities.map(entity => this.toDTO(entity));
  };
}