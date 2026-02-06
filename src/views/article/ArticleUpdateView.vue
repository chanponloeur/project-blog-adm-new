<template>
    <div>
        <h1 class="fw-bold mb-4">Update Article</h1>
    </div>
    <ArticleFrom ref="articleformRef" />
    <div class="d-flex justify-content-between gap-2 mt-3">
        <BaseButton @click="router.push('/article.index')" type="submit" variant="outline-secondary">
            <i class="bi bi-arrow-left"></i>
            Back to Articles
        </BaseButton>
        <BaseButton :disabled="isLoading" type="submit" variant="dark" @click="handleUpdate()">
            {{ isLoading ? 'Updating...' : 'Update' }}
        </BaseButton>
    </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import ArticleFrom from '@/components/from/ArticleFrom.vue';
import { useArticleStore } from '@/stores/article';

const articleformRef = ref(null);
const articleStore = useArticleStore();
const router = useRouter();
const route = useRoute();
const isLoading = ref(false);
const articleId = route.params.id;

onMounted(async () => {
    const data = articleformRef.value.formData;

    await articleStore.fetchArticleById(articleId);
    console.table(articleStore.article);

    data.title = articleStore.article.title;
    data.content = articleStore.article.content;
    data.categoryId = articleStore.article.category.id;
    articleformRef.value.existingThumbnail = articleStore.article.thumbnail || null;

});

const handleUpdate = async () => {
    const formRef = articleformRef.value;
    const form = formRef.formData;
    if (!formRef.validateForm()) {
        return;
    }

    try {
        isLoading.value = true;
        await articleStore.UpdateArticle(articleId, {
            title: form.title.trim(),
            categoryId: Number(form.categoryId),
            content: form.content.trim()
        })

        if (form.thumbnail instanceof File) {
            const uploadData = new FormData();
            uploadData.append('thumbnail', form.thumbnail);
            await articleStore.CreateThumbnail(articleId, uploadData);
        }

    } catch (error) {
        console.log("Error updating article:", error);
    }finally {
        isLoading.value = false;
        router.push({ name: 'article' });
    }
}


</script>