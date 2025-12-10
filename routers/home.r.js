import express from 'express';
import { getAllProductsAndCategories, getPaginatedProductsAndCategories, getAjaxPage, postAjaxPage } from "../controllers/home.c.js";

const router = express.Router();

router.get('/', getAllProductsAndCategories);
router.get('/ajax', getAjaxPage);
router.post('/ajax', postAjaxPage);
router.get('/:page', getPaginatedProductsAndCategories);

export default router;