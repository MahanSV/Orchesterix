import express from 'express';
import authenticate from "#middlewares/authenticityMiddlewares/authentication.ts";
import validate from "#middlewares/validation.ts";
import { createApiRouter } from '#webhost/docs/openApiRouter.ts';
import { z } from 'zod';
import {
  changeRequestStatusByAdminSchema,
  facilityRequestDTOSchema,
  findByIdSchema,
  getAllFacilityRequestWithFilterRequestSchema,
  getAllFacilityRequestWithFilterResponseSchema,
  staffAnswerSchema,
} from '#webhost/validators/facilityRequest.ts';
import { errorSchema } from '#webhost/validators/errorSchema.ts';
import FacilityRequestController from '#webhost/controllers/facilityRequest.ts';

const router = express.Router();
const api = createApiRouter(router, '/facilityRequest');

api.get(
  '/',
  {
    tags: ['FacilityRequest'],
    request: {
      query: getAllFacilityRequestWithFilterRequestSchema
    },
    responses: {
      200: {
        description: 'Users FacilityRequests',
        content: {
          'application/json': { schema: getAllFacilityRequestWithFilterResponseSchema }
        }
      },
      400: {
        description: 'Bad Request',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      },
      401: {
        description: 'Unauthenticated',
        content: {
          'application/json': { schema: errorSchema }
        }
      },
      404: {
        description: 'Not Found',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      },
      500: {
        description: 'Internal Server Error',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      }
    }
  },
  // authenticate,
  validate(getAllFacilityRequestWithFilterRequestSchema),
  FacilityRequestController.getAllFacilityRequestWithFilter
);

api.get(
  '/:id',
  {
    tags: ['FacilityRequest'],
    request: {
      params: findByIdSchema
    },
    responses: {
      200: {
        description: 'Users FacilityRequests',
        content: {
          'application/json': { schema: facilityRequestDTOSchema }
        }
      },
      400: {
        description: 'Bad Request',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      },
      401: {
        description: 'Unauthenticated',
        content: {
          'application/json': { schema: errorSchema }
        }
      },
      404: {
        description: 'Not Found',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      },
      500: {
        description: 'Internal Server Error',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      }
    }
  },
  // authenticate,
  validate(findByIdSchema),
  FacilityRequestController.findById
);

api.patch(
  '/staff-answer',
  {
    tags: ['FacilityRequest'],
    request: {
      body: {
        description: 'Staff answer to user facility request',
        content: {
          'application/json': { schema: staffAnswerSchema }
        }
      }
    },
    responses: {
      200: {
        description: 'Users FacilityRequests',
        content: {
          'application/json': { schema: facilityRequestDTOSchema }
        }
      },
      400: {
        description: 'Bad Request',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      },
      401: {
        description: 'Unauthenticated',
        content: {
          'application/json': { schema: errorSchema }
        }
      },
      404: {
        description: 'Not Found',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      },
      500: {
        description: 'Internal Server Error',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      }
    }
  },
  // authenticate,
  validate(staffAnswerSchema),
  FacilityRequestController.staffAnswer
);

api.patch(
  '/deActive',
  {
    tags: ['FacilityRequest'],
    request: {
      body: {
        description: 'de Active facility request',
        content: {
          'application/json': { schema: z.object({ id: z.string() }) },
        }
      }
    },
    responses: {
      200: {
        description: 'Users FacilityRequests',
        content: {
          'application/json': { schema: facilityRequestDTOSchema }
        }
      },
      400: {
        description: 'Bad Request',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      },
      401: {
        description: 'Unauthenticated',
        content: {
          'application/json': { schema: errorSchema }
        }
      },
      404: {
        description: 'Not Found',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      },
      500: {
        description: 'Internal Server Error',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      }
    }
  },
  // authenticate,
  validate(findByIdSchema),
  FacilityRequestController.deActiveFacilityRequest
);

api.patch(
  '/status',
  {
    tags: ['FacilityRequest'],
    request: {
      body: {
        description: 'change FacilityRequest status.',
        content: {
          'application/json': { schema: changeRequestStatusByAdminSchema },
        }
      }
    },
    responses: {
      200: {
        description: 'Users FacilityRequests',
        content: {
          'application/json': { schema: facilityRequestDTOSchema }
        }
      },
      400: {
        description: 'Bad Request',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      },
      401: {
        description: 'Unauthenticated',
        content: {
          'application/json': { schema: errorSchema }
        }
      },
      404: {
        description: 'Not Found',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      },
      500: {
        description: 'Internal Server Error',
        content: {
          'application/json': {
            schema: errorSchema
          }
        },
      }
    }
  },
  // authenticate,
  validate(changeRequestStatusByAdminSchema),
  FacilityRequestController.changeRequestStatusByAdmin
);

export default router;