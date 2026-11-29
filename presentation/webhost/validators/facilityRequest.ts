import { z } from 'zod';
import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi';
import { userDTOSchema } from '#webhost/validators/user.ts';
import { staffDTOSchema } from '#webhost/validators/staff.ts';
import { bankAccountDTOSchema } from '#webhost/validators/bankAccount.ts';

extendZodWithOpenApi(z);

const facilityRequestStatus = z.enum([
  'WAITING_FOR_SUPPORT',
  'WAITING_FOR_MANAGER',
  'REJECTED_BY_SUPPORT',
  'REJECTED_BY_MANAGER',
  'ACCEPTED'
]);

const facilityRequestDTOSchema = z.object({
  id: z.string(),
  status: facilityRequestStatus,
  isActive: z.boolean(),
  staffAnswer: z.string()
    .optional()
    .nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  userId: z.string(),
  staffId: z.string()
    .optional()
    .nullable(),
  user: z.lazy((): z.ZodType => userDTOSchema)
    .optional()
    .nullable(),
  staff: z.lazy((): z.ZodType => staffDTOSchema)
    .optional()
    .nullable(),
  bankAccountFacilities: z.array(z.lazy((): z.ZodType => bankAccountDTOSchema))
    .optional()
    .nullable(),
}).openapi('facilityRequestDTOSchema');

const findByIdSchema = z.object({
  id: z.string(),
});

const createSchema = z.object({
  status: facilityRequestStatus
    .optional()
    .nullable(),
  isActive: z.boolean()
    .optional()
    .nullable(),
  staffAnswer: z.string()
    .optional()
    .nullable(),
  userId: z.string(),
  staffId: z.string()
    .optional()
    .nullable(),
});

const staffAnswerSchema = z.object({
  id: z.string(),
  staffAnswer: z.string()
    .optional()
    .nullable(),
  staffId: z.string(),
});

const changeRequestStatusByAdminSchema = z.object({
  id: z.string(),
  status: facilityRequestStatus
});

const getAllFacilityRequestWithFilterRequestSchema = z.object({
  userNationalId: z.string()
    .optional()
    .nullable(),

  status: facilityRequestStatus
    .optional()
    .nullable(),

  isActive: z.boolean()
    .optional()
    .nullable(),

  page: z.number()
    .min(1, {error: 'شماره صفحه درخواستی نمیتواند کمتر از 1 باشد.'}),

  limit: z.number()
    .min(1, {error: 'تعداد آیتم درخواستی نمیتواند کمتر از 1 باشد.'})
    .max(10, {error: 'تعداد آیتم درخواستی نمیتواند بیشتر از 10 باشد.'}),

  sortOrder: z.enum(['asc', 'desc'], {error: 'ترتیب آیتم ها باید  asc یا desc باشد.'}),
});

const getAllFacilityRequestWithFilterResponseSchema = z.object({
  facilityRequests: z.array(facilityRequestDTOSchema),
  total: z.number(),
  page: z.number(),
  totalPages: z.number(),
});

export {
  facilityRequestDTOSchema,
  findByIdSchema,
  createSchema,
  staffAnswerSchema,
  changeRequestStatusByAdminSchema,
  getAllFacilityRequestWithFilterRequestSchema,
  getAllFacilityRequestWithFilterResponseSchema,
}