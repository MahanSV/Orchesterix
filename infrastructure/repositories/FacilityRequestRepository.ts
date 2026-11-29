import { BaseRepository } from '#repositories/BaseRepository.ts';
import prisma from '#context/dbContext/prisma/client.ts';
import FacilityRequest from '#models/FacilityRequest.ts';
import { FacilityRequestRepositoryInterface } from '#domain/interfaces/FacilityRequestRepositoryInterface.ts';


export class FacilityRequestRepository extends BaseRepository<FacilityRequest> implements FacilityRequestRepositoryInterface {
  constructor() {
    super(FacilityRequest.createFromSnapshot);
  };

  async findById(id: string): Promise<FacilityRequest | null>  {
    const dataModel = await prisma.facilityRequest.findUnique({
      where: {
        id
      },
      include: {
        user: true,
        staff: true,
      }
    });

    return dataModel && FacilityRequest.createFromSnapshot(dataModel);
  };
}