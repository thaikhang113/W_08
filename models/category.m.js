import db from './db.js'
const TABLE_NAME = 'categories';
export default {
    all: async () => {
        return await db(TABLE_NAME).select('*');
    },
    create: async (category) => {
        return await db(TABLE_NAME).insert(category);
    },

    update: async (id, category) => {
        return await db(TABLE_NAME).where({ id }).update(category);
    },

    del: async (id) => {
        const products = await db('products').where({ category_id: id });
        if (products.length > 0) {
            throw new Error('Không thể xóa danh mục khi vẫn còn sản phẩm.');
        }
        return await db(TABLE_NAME).where({ id }).del();
    }
};