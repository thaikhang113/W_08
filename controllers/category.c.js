import categoryM from "../models/category.m.js";
import productM from "../models/product.m.js";

export default {
  getAllProductsOfCategory: async (req, res) => {
    const catId = Number(req.params.id);
    const categories = await categoryM.all();
    const currentCat = categories.find(c => c.id === catId);
    if (currentCat) {
      currentCat.current = true;
    }
    const products = await productM.allOfCategory(catId);
    res.render("product/products", { products, categories });
  },

  getCategories: async (req, res) => {
    const categories = await categoryM.all();
    res.render("cat", { categories });
  },

  postCategory: async (req, res) => {
    const newCategory = {
      title: req.body.title
    };
    await categoryM.create(newCategory);
    res.redirect("/categories");
  },

  putCategory: async (req, res) => {
    const catId = Number(req.body.id);
    const updatedCategory = {
      title: req.body.title
    };
    await categoryM.update(catId, updatedCategory);
    res.redirect("/categories");
  },

  getSelectCategory: async (req, res) => {
    const catId = Number(req.params.id);
    const categories = await categoryM.all();
    const selectedCategory = categories.find(c => c.id === catId);
    if (selectedCategory) {
      selectedCategory.current = true;
    }
    res.render("cat", { categories, selectedCategory });
  },

  deleteCategory: async (req, res) => {
    const catId = Number(req.body.id);
    let errorMessage = null;
    try {
      await categoryM.del(catId);
    } catch (error) {
      errorMessage = error.message;
    }

    if (errorMessage) {
      const categories = await categoryM.all();
      const selectedCategory = categories.find(c => c.id === catId);
      if (selectedCategory) {
        selectedCategory.current = true;
      }
      res.render("cat", {
        categories,
        selectedCategory,
        errorMessage: errorMessage
      });
    } else {
      res.redirect("/categories");
    }
  }
};