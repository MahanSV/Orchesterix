import { FacilityRequestServiceInterface } from '#application/interfaces/FacilityRequestServiceInterface.ts';
import { FacilityRequestRepositoryInterface } from '#domain/interfaces/FacilityRequestRepositoryInterface.ts';
import { FacilityRequestRepository } from '#repositories/FacilityRequestRepository.ts';
import { FacilityRequestDTO } from '#application/dto/FacilityRequestDTO.ts';
import ApiError from '#webhost/errors/apiError.js';
import httpStatus from 'http-status';
import { FacilityRequestMapper } from '#application/mappers/FacilityRequestMapper.ts';


export class FacilityRequestService implements FacilityRequestServiceInterface {
  private facilityRequestRepository: FacilityRequestRepositoryInterface;

  constructor(facilityRequestRepository: FacilityRequestRepositoryInterface = new FacilityRequestRepository()) {
    this.facilityRequestRepository = facilityRequestRepository;
  };

  async findById(id: string): Promise<FacilityRequestDTO> {
    const facilityRequest = await this.facilityRequestRepository.findById(id);

    if (!facilityRequest)
      throw new ApiError(httpStatus.NOT_FOUND, 'درخواست تسهیلاتی مورد نظر یافت نشد.', 'Error');

    return FacilityRequestMapper.toDTO(facilityRequest);
  };
}