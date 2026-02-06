import { ref, computed, onMounted } from 'vue'
import { defineStore } from 'pinia'
import api from '@/api/api'

export const useArticleStore = defineStore('article', () => {
    const articles = ref([])
    const articleOwn = ref([])
    const article = ref(null)
    const isLoading = ref(false)
    const page = ref(1)
    const hasMore = ref(true)
    const search = ref('')

    const fetchArticle = async (isLoadMore = false) => {
        isLoading.value = true
        try {
            const response = await api.get(`/articles`, {
                params: {
                    _page: page.value,
                    _per_page: 9,
                    sortBy: 'createdAt',
                    sortDir: 'desc',
                    search: search.value,
                },
            });

            const item = response.data.data.items || [];
            if (isLoadMore) {
                articles.value.push(...item);
            } else {
                page.value = 1;
                articles.value = item;
            }

            hasMore.value = response.data.data.meta.hasNextPage === true;

        } catch (error) {
            throw error;
        } finally {
            isLoading.value = false
        }
    }

    const FetchMoreArticle = async () => {
        if (!hasMore.value) return;

        page.value++;
        await fetchArticle(true);
    }

    const fetchArticleById = async (id) => {
        try {
            const response = await api.get(`/articles/${id}`);
            article.value = response.data.data;
        } catch (error) {
            console.log("Error fetching article by ID:", error);
        }
    }

    const fetchArticleOwned = async () => {
        try {
            const response = await api.get('/articles/own');
            articleOwn.value = response.data.data.items;
            console.log(articleOwn.value);

        } catch (error) {
            console.log("Error fetching article owned:", error);
        }
    }

    const CreateArticle = async (playload) => {
        try {
            const response = await api.post('/articles', playload);
            return response.data;
        } catch (error) {
            console.log("Error creating article:", error);
        }
    }

    const CreateThumbnail = async (id, playload) => {
        try {
            const response = await api.post(`/articles/${id}/thumbnail`, playload, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response.data;
        } catch (error) {
            console.log("Error creating thumbnail:", error);
        }
    }

    const DeleteArticle = async (id) => {
        try {
            const response = await api.delete(`/articles/${id}`);
            return response.data;
        } catch (error) {
            console.log("Error deleting article:", error);
        }
    }

    const UpdateArticle = async (id, playload) => {
        try {
            const response = await api.put(`/articles/${id}`, playload);
            return response.data;
        } catch (error) {
            console.log("Error updating article:", error);
        }
    }


    return {
        fetchArticle,
        articles,
        isLoading,
        article,
        fetchArticleById,
        fetchArticleOwned,
        articleOwn,
        CreateArticle,
        CreateThumbnail,
        DeleteArticle,
        UpdateArticle,
        page,
        hasMore,
        FetchMoreArticle,
        search

    }
})
