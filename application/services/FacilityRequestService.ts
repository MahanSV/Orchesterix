import { FacilityRequestServiceInterface } from '#application/interfaces/FacilityRequestServiceInterface.ts';
import { FacilityRequestRepositoryInterface } from '#domain/interfaces/FacilityRequestRepositoryInterface.ts';
import { FacilityRequestRepository } from '#repositories/FacilityRequestRepository.ts';
import { FacilityRequestDTO } from '#application/dto/FacilityRequestDTO.ts';
import ApiError from '#webhost/errors/apiError.ts';
import httpStatus from 'http-status';
import { FacilityRequestMapper } from '#application/mappers/FacilityRequestMapper.ts';
import {
  createFacilityRequestCommand,
  facilityRequestQuery,
  staffAnswerCommand,
} from '#application/types/facilityRequest/command.ts';
import { FacilityRequestFactory } from '#domain/factories/FacilityRequestFactory.ts';
import { FacilityRequestStatus } from '#domain/enums/facilityRequest.ts';
import { UserRepositoryInterface } from '#domain/interfaces/UserRepository.ts';
import UserRepository from '#repositories/UserRepository.ts';

export class FacilityRequestService implements FacilityRequestServiceInterface {
  private facilityRequestRepository: FacilityRequestRepositoryInterface;
  private userRepository: UserRepositoryInterface;

  constructor(
    facilityRequestRepository: FacilityRequestRepositoryInterface = new FacilityRequestRepository(),
    userRepository: UserRepositoryInterface = new UserRepository(),
  ) {
    this.facilityRequestRepository = facilityRequestRepository;
    this.userRepository = userRepository;
  };

  async findById(id: string): Promise<FacilityRequestDTO> {
    const facilityRequest = await this.facilityRequestRepository.findById(id);

    if (!facilityRequest)
      throw new ApiError(httpStatus.NOT_FOUND, 'درخواست تسهیلاتی مورد نظر یافت نشد.', 'Error');

    return FacilityRequestMapper.toDTOWithGroupedFacilityData(facilityRequest);
  };

  async create(command: createFacilityRequestCommand): Promise<FacilityRequestDTO> {
    const user = this.userRepository.checkUserExists(command.userId);

    if (!user) throw new ApiError(httpStatus.NOT_FOUND, 'کاربر یافت نشد.', 'Error');

    const facilityRequestEntity = FacilityRequestFactory.create(command);

    const addFacilityRequest = await this.facilityRequestRepository.create(facilityRequestEntity);

    if (!addFacilityRequest)
      throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'خطا در هنگام ایجاد درخواست تسهیلاتی کاربر.', 'Error');

    return FacilityRequestMapper.toDTO(addFacilityRequest);
  };

  async staffAnswer(command: staffAnswerCommand): Promise<FacilityRequestDTO> {
    const facilityRequest = await this.facilityRequestRepository.checkExistAndIsActive(command.id);

    if (!facilityRequest) throw new ApiError(httpStatus.NOT_FOUND, 'درخواست تسهیلاتی کاربر یافت نشد.', 'Error');

    facilityRequest.id = facilityRequest.id;
    facilityRequest.status = FacilityRequestStatus.waitingForManager;
    facilityRequest.isActive = facilityRequest.isActive;
    facilityRequest.staffAnswer = command.staffAnswer ?? undefined;
    facilityRequest.createdAt = facilityRequest.createdAt;
    facilityRequest.updatedAt = new Date();
    facilityRequest.userId = facilityRequest.userId;
    facilityRequest.staffId = command.staffId;

    const updateFacilityRequest = await this.facilityRequestRepository.update(facilityRequest);

    if (!updateFacilityRequest)
      throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'خطا درهنگام ثبت پاسخ کارمند.', 'Error');

    return FacilityRequestMapper.toDTO(updateFacilityRequest);
  };

  async deActiveFacilityRequest(id: string): Promise<FacilityRequestDTO> {
    const facilityRequest = await this.facilityRequestRepository.checkExist(id);

    if (!facilityRequest) throw new ApiError(httpStatus.NOT_FOUND, 'درخواست تسهیلاتی کاربر یافت نشد.', 'Error');

    if (!facilityRequest.isActive)
      throw new ApiError(httpStatus.BAD_REQUEST, 'درخواست تسهیلاتی کاربر غیر فعال است.', 'Error');

    const deActiveRequest = await this.facilityRequestRepository.deActiveFacilityRequest(id);

    if (!deActiveRequest)
      throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'خطا در هنگام غیر فعال کردن درخواست.', 'Error');

    return FacilityRequestMapper.toDTO(deActiveRequest);
  };

  async changeRequestStatusByAdmin(id: string, status: FacilityRequestStatus): Promise<FacilityRequestDTO> {
    const facilityRequest = await this.facilityRequestRepository.checkExistAndIsActive(id);

    if (!facilityRequest)
      throw new ApiError(httpStatus.NOT_FOUND, 'درخواست تسهیلاتی کاربر یافت نشد.', 'Error');

    if (!facilityRequest.staffId)
      throw new ApiError(httpStatus.FORBIDDEN, 'این درخواست هنوز توسط کارشناس بررسی نشده.', 'Error');

    const changedRequestStatus = await this.facilityRequestRepository.changeStatus(
      id,
      status
    );

    if (!changedRequestStatus)
      throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'خطا در هنگام به روزرسانی وضعیت درخواست تسهیلاتی.', 'Error');

    return FacilityRequestMapper.toDTO(changedRequestStatus);
  };

  async getAllFacilityRequestWithFilter(query: facilityRequestQuery): Promise<{
    facilityRequests: FacilityRequestDTO[],
    total: number,
    page: number,
    totalPages: number,
  }> {
    const result = await this.facilityRequestRepository.getAllFacilityRequestWithFilter(query);

    const facilityRequestsDTOList = result.facilityRequests.length > 0 ? FacilityRequestMapper.toDTOList(result.facilityRequests) : [];

    return {
      facilityRequests: facilityRequestsDTOList,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    };
  };

  async deleteRequestAndBankAccountFacility(id: string): Promise<void> {
    const facilityRequest = await this.facilityRequestRepository.checkExist(id);

    if (!facilityRequest)
      throw new ApiError(httpStatus.NOT_FOUND, 'درخواست تسهیلاتی کاربر یافت نشد.', 'Error');

    await this.facilityRequestRepository.deleteRequestAndBankAccountFacility(id);
  };
}