import { ref } from 'vue'
import { defineStore } from 'pinia'
import api from "@/api/api"


export const useCategoryStore = defineStore('category', () => {

    const categories = ref([]);
    const category = ref(null);


    const fetCategory = async () => {
        try {
            const res = await api.get('/categories')
            categories.value = res.data.data.items

        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    }

    const DeleteCategory = async (id) => {
        try {
            const res = await api.delete(`/categories/${id}`);
            return res.data.data.items;
        } catch (error) {
            console.error("Error deleting category:", error);
        }
    }

    const UpdateCategory = async (id, playload) => {
        try {
            const res = await api.put(`/categories/${id}`, playload);
            return res.data.data.items;
        } catch (error) {
            console.error("Error updating category:", error);
        }
    }

    const fetCategoryById = async (id) => {
        try {
            const res = await api.get(`/categories/${id}`);
            category.value = res.data.data;
        } catch (error) {
            console.error("Error fetching category by ID:", error);
        }
    }

    const CreateCategory = async (playload) => {
        try {
            const res = await api.post('/categories', playload);
            return res.data.data.items;
        } catch (error) {
            console.error("Error creating category:", error);
        }
    }

    return {
        categories,
        DeleteCategory,
        fetCategory,
        fetCategoryById,
        category,
        UpdateCategory,
        CreateCategory
    }

});
