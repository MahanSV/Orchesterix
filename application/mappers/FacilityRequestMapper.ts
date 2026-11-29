import FacilityRequest from '#models/FacilityRequest.ts';
import { FacilityRequestDTO } from '#application/dto/FacilityRequestDTO.ts';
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

  public static toDTOList(entities: FacilityRequestDTO[]) {
    entities.map(entity => this.toDTO(entity));
  };
}