import { BaseRepository } from '#repositories/BaseRepository.ts';
import prisma from '#context/dbContext/prisma/client.ts';
import FacilityRequest from '#models/FacilityRequest.ts';
import { FacilityRequestRepositoryInterface } from '#domain/interfaces/FacilityRequestRepositoryInterface.ts';
import { FacilityRequestStatus } from '#domain/enums/facilityRequest.js';
import { facilityRequestQuery } from '#application/types/facilityRequest/command.js';


export class FacilityRequestRepository extends BaseRepository<FacilityRequest> implements FacilityRequestRepositoryInterface {
  constructor() {
    super(FacilityRequest.createFromSnapshot);
  }

  async findById(id: string): Promise<FacilityRequest | null> {
    const dataModel = await prisma.facilityRequest.findUnique({
      where: {
        id,
      },
      include: {
        user: true,
        staff: true,
        bankAccountFacilities: {
          include: {
            facilityField: {
              include: {
                facilityTemplate: true
              }
            }
          }
        }
      },
    });

    return dataModel && FacilityRequest.createFromSnapshot(dataModel);
  };

  async checkExist(id: string): Promise<FacilityRequest | null> {
    const dataModel = await prisma.facilityRequest.findUnique({
      where: {
        id,
      },
    });

    return dataModel && FacilityRequest.createFromSnapshot(dataModel);
  }

  async checkExistAndIsActive(id: string): Promise<FacilityRequest | null> {
    const dataModel = await prisma.facilityRequest.findUnique({
      where: {
        id,
        isActive: true,
      },
    });

    return dataModel && FacilityRequest.createFromSnapshot(dataModel);
  }

  async create(entity: FacilityRequest): Promise<FacilityRequest> {
    const dataModel = await prisma.facilityRequest.create({
      data: this.createForFacilityRequestSchema(entity),
    });

    return dataModel && FacilityRequest.createFromSnapshot(dataModel);
  }

  async update(entity: FacilityRequest): Promise<FacilityRequest> {
    const dataModel = await prisma.facilityRequest.update({
      where: {
        id: entity.id,
      },
      data: this.createForFacilityRequestSchema(entity),
    });

    return dataModel && FacilityRequest.createFromSnapshot(dataModel);
  }

  async deActiveFacilityRequest(id: string): Promise<FacilityRequest> {
    const dataModel = await prisma.facilityRequest.update({
      where: {
        id,
      },
      data: {
        isActive: false,
      },
    });

    return dataModel && FacilityRequest.createFromSnapshot(dataModel);
  }

  async changeStatus(id: string, status: FacilityRequestStatus): Promise<FacilityRequest> {
    const dataModel = await prisma.facilityRequest.update({
      where: {
        id,
      },
      data: {
        status: status,
      },
    });

    return dataModel && FacilityRequest.createFromSnapshot(dataModel);
  }

  async getAllFacilityRequestWithFilter(query: facilityRequestQuery): Promise<{
    facilityRequests: FacilityRequest[],
    total: number,
    page: number,
    totalPages: number,
  }> {
    const where: any = {};

    if (query?.isActive) where.isActive = query.isActive;

    if (query?.status) where.status = query.status;

    if (query?.userNationalId) {
      where.user = {
        nationalId: query?.userNationalId,
      }
    }

    const skip = (query.page - 1) * query.limit;

    const [dataModels, total] = await Promise.all([
      prisma.facilityRequest.findMany({
        where,
        skip,
        take: query.limit,
        orderBy: {
          createdAt: query.sortOrder,
        },
        include: {
          user: true,
          bankAccountFacilities: {
            include: {
              facilityField: {
                include: {
                  facilityTemplate: true
                }
              }
            }
          }
        }
      }),

      prisma.facilityRequest.count({where}),
    ]);

    return {
      facilityRequests: dataModels.map(data => FacilityRequest.createFromSnapshot(data)),
      total,
      page: query.page,
      totalPages: Math.ceil(total / query.limit),
    };
  };

  async deleteRequestAndBankAccountFacility(id: string): Promise<void> {
    await prisma.$transaction(async (tx) => {

      await tx.bankAccountFacility.deleteMany({
        where: {
          facilityRequestId: id,
        },
      });

      await tx.facilityRequest.delete({
        where: {
          id,
        },
      });

    });
  };

  createForFacilityRequestSchema(entity: FacilityRequest) {
    return {
      id: entity.id,
      status: entity.status,
      isActive: entity.isActive,
      staffAnswer: entity?.staffAnswer,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      userId: entity.userId,
      staffId: entity?.staffId,
    };
  };
}