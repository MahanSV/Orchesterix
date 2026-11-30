import type { Request, Response } from 'express';
import httpStatus from 'http-status';
import { FacilityRequestServiceInterface } from '#application/interfaces/FacilityRequestServiceInterface.ts';
import { FacilityRequestService } from '#application/services/FacilityRequestService.ts';
import { FacilityRequestStatus } from '#domain/enums/facilityRequest.ts';

class FacilityRequestController {
  private facilityRequestService: FacilityRequestServiceInterface;

  constructor(facilityRequestService: FacilityRequestServiceInterface = new FacilityRequestService()) {
    this.facilityRequestService = facilityRequestService;
  };

  public findById = async (req: Request, res: Response): Promise<any> => {
    try {
      const id = req.params.id;

      const facilityRequest = await this.facilityRequestService.findById(id);

      res.status(httpStatus.OK).send({
        message: 'درخواست تسهیلاتی با موفقیت دریافت شد.',
        facilityRequest
      });
    }
    catch (error) {
      throw error;
    }
  };
  
  public staffAnswer = async (req: Request, res: Response): Promise<any> => {
    try {
      const command = {
        id: req.body.id,
        staffAnswer: req.body.staffAnswer,
        staffId: req.body.staffId,
      };

      const facilityRequest = await this.facilityRequestService.staffAnswer(command);

      res.status(httpStatus.OK).send({
        message: 'ثبت پاسخ کارمند روی درخواست تسهیلاتی با موفقیت دریافت شد.',
        facilityRequest
      });
    }
    catch (error) {
      throw error;
    }
  };
  
  public deActiveFacilityRequest = async (req: Request, res: Response): Promise<any> => {
    try {
      const id = req.body.id;

      const facilityRequest = await this.facilityRequestService.deActiveFacilityRequest(id);

      res.status(httpStatus.OK).send({
        message: 'غیر فعال کرن درخواست تسهیلاتی با موفقیت دریافت شد.',
        facilityRequest
      });
    }
    catch (error) {
      throw error;
    }
  };
  
  public changeRequestStatusByAdmin = async (req: Request, res: Response): Promise<any> => {
    try {
      const { id, status } = req.body;

      const facilityRequest = await this.facilityRequestService.changeRequestStatusByAdmin(id, status);

      res.status(httpStatus.OK).send({
        message: 'به روزرسانی درخواست تسهیلاتی با موفقیت به روزرسانی دریافت شد.',
        facilityRequest
      });
    }
    catch (error) {
      throw error;
    }
  };
  
  public getAllFacilityRequestWithFilter = async (req: Request, res: Response): Promise<any> => {
    try {
      const query = {
        userNationalId: req.query.userNationalId as string | undefined,
        status: req.query.status as FacilityRequestStatus | undefined,
        isActive: req.query.isActive as boolean | undefined,
        page: Number(req.query.page) || 1,
        limit:  Number(req.query.limit) || 10,
        sortOrder: req.query.sortOrder as 'asc' | 'desc',
      };

      const facilityRequests = await this.facilityRequestService.getAllFacilityRequestWithFilter(query);

      res.status(httpStatus.OK).send({
        message: 'لیست درخواست های تسهیلاتی فیلتردار با موفقیت دریافت شد.',
        facilityRequests
      });
    }
    catch (error) {
      throw error;
    }
  };
}

export default new FacilityRequestController();