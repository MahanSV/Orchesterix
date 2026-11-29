import FacilityRequest from '#models/FacilityRequest.ts';
import crypto from 'crypto';
import { FacilityRequestStatus } from '#domain/enums/facilityRequest.ts';
import { createFacilityRequestCommand } from '#application/types/facilityRequest/command.ts';

export class FacilityRequestFactory {
  /**
   * Creates a new FacilityRequest entity
   */
  public static create(command: createFacilityRequestCommand): FacilityRequest {
    // Add any domain logic or validation here before creating the entity
    return FacilityRequest.create({
      id: command.id || crypto.randomUUID(), // Generate ID if isn't provided
      status: command.status || FacilityRequestStatus.waitingForSupport,
      isActive: command.isActive || true,
      staffAnswer: command.staffAnswer,
      createdAt: command.createdAt || new Date(),
      updatedAt: command.updatedAt || new Date(),
      userId: command.userId,
      staffId: command.staffId,
    })
  };
}