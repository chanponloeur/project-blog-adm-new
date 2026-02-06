<template>
    <div class="d-flex mb-4 align-items-center">
        <h1 class="fw-bold">All Articles</h1>
        <BaseButton @click="createArticle" variant="dark" class="ms-auto">Create Article</BaseButton>
    </div>

    <BaseTable :columns="columns" :items="articleStore.articleOwn" :isLoading="isLoading" @delete="onDelete"
        @edit="onEdit">
        <template #column-thumbnail="{ item }">
            <img :src="item.thumbnail" alt="Thumbnail" class="img-fluid rounded"
                style="width: 80px; height: 60px; object-fit: cover;">
        </template>

        <template #column-category="{ item }">
            <span class="badge p-2" :class="item.category?.name ? 'bg-primary' : 'bg-danger'">{{ item.category?.name ||
                'Null' }}
            </span>
        </template>

        <template #column-title="{ item }">
            <span class="fw-bold">{{ item.title }}</span>
        </template>

        <template #column-content="{ item }">
            <span>{{ item.content.substring(0, 100) }}...</span>
        </template>

    </BaseTable>

    <BaseModel :showModel="showModel" title="Delete Article">
        <template #content>
            <p>Are you sure you want to delete this article?</p>
        </template>

        <template #footer>
            <div class="d-flex justify-content-end gap-2">
                <BaseButton variant="outline-secondary" @click="showModel = false">Cancel</BaseButton>
                <BaseButton :disabled="isLoading" variant="danger" @click="ComfirmDeleteArticle(id)">
                    {{ isLoading ? 'Deleting...' : 'Delete' }}
                </BaseButton>
            </div>
        </template>
    </BaseModel>

</template>

<script setup>
import { useRouter } from 'vue-router';
import { useArticleStore } from '@/stores/article';
import { onMounted, ref } from 'vue';

const articleStore = useArticleStore();
const router = useRouter();
const isLoading = ref(false);
const showModel = ref(false);
const seletedID = ref(null);

const columns = [
    { key: 'thumbnail', label: 'Thumbnail' },
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category' },
    { key: 'content', label: 'Content' },
]

onMounted(async () => {
    try {
        isLoading.value = true
        await articleStore.fetchArticleOwned();

    } finally {
        isLoading.value = false
    }
});

function createArticle() {
    router.push({ name: 'create-article' });
}

function onDelete(id) {
    showModel.value = !showModel.value;
    seletedID.value = id;
}

async function ComfirmDeleteArticle() {
    try {
        isLoading.value = true;
        await articleStore.DeleteArticle(seletedID.value);
        showModel.value = false;
        await articleStore.fetchArticleOwned();
    } finally {
        isLoading.value = false
    }
}

function onEdit(id) {
    seletedID.value = id;
    router.push({ name: 'article-update', params: { id: seletedID.value } });
}

</script>