import express from 'express';
import { login , register, updateProfile,logout } from '../controller/user.controller.js';
import isauthenticated from '../middlewares/isauthenticated.js';



const router = express.Router();

router.route('/login').post(login);
router.route('/register').post(register);
router.route('/profile/update').post(isauthenticated,updateProfile);
router.route('/logout').get(logout);

export default router;