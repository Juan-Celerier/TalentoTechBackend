import { Router } from 'express';
import { 
    getCart, 
    addItem, 
    emptyCart 
} from '../controller/cart.controller.js';
import { verifyToken } from '../middlewares/authJWT.js';

const router = Router();


router.use(verifyToken);

router.get('/:userId', getCart);
router.post('/:userId', addItem);
router.delete('/:userId', emptyCart);

export default router;