import { Router } from 'express';
import { 
    getAllUsers, 
    getUserById, 
    createUserController, 
    updateUserController, 
    loginUser 
} from '../controller/user.controller.js';
import { verifyToken, checkAdmin } from '../middlewares/authJWT.js';

const router = Router();


router.post('/register', createUserController);
router.post('/login', loginUser);


router.get('/', verifyToken, checkAdmin, getAllUsers);


router.get('/:id', verifyToken, getUserById);
router.put('/:id', verifyToken, updateUserController);

export default router;