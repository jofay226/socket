import { protectedRoute } from './../middleware/ProtectedRoute.ts';
import  express from 'express';
import { login, register, updateProfile } from '../controllers/auth.controller.ts';
import multer from 'multer';


const upload = multer({ dest: 'uploads/' })


const router = express.Router();



router.post('/register', register)
router.post('/login', login)
router.patch('/profile', protectedRoute, upload.single('profileImg') ,updateProfile)






export default router