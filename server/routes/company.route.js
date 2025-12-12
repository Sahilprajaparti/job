import express from 'express';
import isauthenticated from '../middlewares/isauthenticated.js';
import { getCompanyById, registercompany,updateCompany,getCompany } from '../controller/company.controller.js';



const router = express.Router();

router.route('/register').post(isauthenticated,registercompany);
// router.route('/get').post(isauthenticated, getCompany);
router.get("/get", isauthenticated, getCompany);
router.route('/get/:id').get(isauthenticated,getCompanyById);
router.route('/update/:id').put(isauthenticated, updateCompany);



export default router;