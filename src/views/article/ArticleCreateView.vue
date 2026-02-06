<template>
    <div>
        <h1 class="fw-bold mb-4">Create Article</h1>
    </div>
    <ArticleFrom ref="articleformRef" />
    <div class="d-flex justify-content-between gap-2 mt-3">
        <BaseButton @click="router.push('/article.index')" type="submit" variant="outline-secondary">
            <i class="bi bi-arrow-left"></i>
            Back to Articles
        </BaseButton>
        <BaseButton :disabled="isLoading" type="submit" variant="dark" @click="handlePublish()">{{ isLoading ?
            'Publishing...' : 'Publish' }}</BaseButton>
    </div>
</template>

<script setup>
import ArticleFrom from '@/components/from/ArticleFrom.vue';
import { useArticleStore } from '@/stores/article';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const articleStore = useArticleStore();
const router = useRouter();
const articleformRef = ref(null);

const isLoading = ref(false);

const handlePublish = async () => {
    const formRef = articleformRef.value;
    if (!formRef.validateForm()) {
        return;
    }

    try {
        isLoading.value = true;

        const form = formRef.formData;

        const res = await articleStore.CreateArticle({
            title: form.title,
            categoryId: Number(form.categoryId),
            content: form.content
        });

        const articleId = res.data.id;

        if (form.thumbnail) {
            const formData = new FormData();
            formData.append('thumbnail', form.thumbnail);

            await articleStore.CreateThumbnail(articleId, formData);
        }

        formRef.resetForm();
        router.push({ name: 'article' });

    } catch (error) {
        console.log("Error publishing article:", error);
    } finally {
        isLoading.value = false;
    }
};

</script>