import categoryM from "../models/category.m.js";
import productM from "../models/product.m.js";

const pageSize = 3;

export const getAllProductsAndCategories = async (req, res) => {
  const products = await productM.all();
  const categories = await categoryM.all();
  res.render("product/products", { products, categories });
};

export const getPaginatedProductsAndCategories = async (req, res) => {
    const page = req.params.page;
    const { products, total, safePage, safePageSize } = await productM.allWithPagination(page, pageSize);
    const totalPages = Math.ceil(total / safePageSize);
    const categories = await categoryM.all();
    
    res.render("product/productsWithPaging", { 
        products, 
        categories, 
        totalPages,
        page: safePage, 
        enablePrev: safePage > 1 && totalPages > 1, 
        enableNext: safePage < totalPages && totalPages > 1 
    });
};

export const getAjaxPage = async (req, res) => {
    const categories = await categoryM.all();
    res.render("product/productsAjaxPaging", { categories });
};

export const postAjaxPage = async (req, res) => {
    const { page } = req.body;
    const { products, total, safePage, safePageSize } = await productM.allWithPagination(page, pageSize);
    const totalPages = Math.ceil(total / safePageSize);
    res.json({ products, totalPages, page: safePage });
};