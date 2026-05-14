import { Router } from "express";
import clientController from "../../modules/Client/controller/client.controller";
import { authMiddleware }from "../../middlewares/auth.middleware";
import { injectFileToBody } from "../../middlewares/injectFile";
import { upload } from "../../middlewares/upload.middleware";

const router = Router();

// POST /api/v1/clients  Create client
router.post("/",
  authMiddleware,
  upload.single("logo"),  
  injectFileToBody, 
  clientController.create
);
  //GET /api/v1/client Get all clients
router.get(
 "/",
  authMiddleware,
  clientController.getAll
);
// GET /api/v1/clients/:id Get single client 
router.get(
  "/:id",
  authMiddleware,
  clientController.getOne
);
 //PUT /api/v1/clients/:id Update client
router.put(
  "/:id",
  authMiddleware,
  upload.single("logo"),  
  injectFileToBody,
  clientController.update
);
//DELETE /api/v1/clients/:id  Delete client
router.delete(
  "/:id",
  authMiddleware,
  clientController.delete
);

export default router;