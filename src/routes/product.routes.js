import { Router } from 'express';
import { 
    getProducts, 
    getProduct, 
    createProductController, 
    updateProductById, 
    deleteProductById 
} from '../controller/product.controller.js';

import { verifyToken, checkAdmin } from '../middlewares/authJWT.js';

const router = Router();


router.get('/', getProducts);
router.get('/:id', getProduct);

router.post('/', verifyToken, checkAdmin, createProductController); 
router.put('/:id', verifyToken, checkAdmin, updateProductById);
router.delete('/:id', verifyToken, checkAdmin, deleteProductById);

export default router;