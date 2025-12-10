import { Router } from 'express';
import userRoutes from './user.routes.js';
import productRoutes from './product.routes.js';
import cartRoutes from './cart.routes.js';

const router = Router();


// Ejemplo: http://localhost:3000/api/users/login
router.use('/users', userRoutes);

// Ejemplo: http://localhost:3000/api/products
router.use('/products', productRoutes);

// Ejemplo: http://localhost:3000/api/cart/usuario123
router.use('/cart', cartRoutes);

export default router;