<template>
    <div v-if="isLoding">
        <div class="card border shadow-sm rounded h-100 placeholder-glow">
            <div class="p-3">
                <div class="bg-secondary bg-opacity-25 rounded w-100" style="height: 180px;"></div>
            </div>
            <div class="card-body p-3 pt-0">
                <div class="bg-secondary placeholder col-9 mb-2 rounded" style="height: 20px;"></div>
                <div class="mb-3">
                    <div class=" bg-secondary placeholder col-12 mb-1 rounded" style="height: 14px;"></div>
                    <div class=" bg-secondary placeholder col-10 rounded" style="height: 14px;"></div>
                </div>
                <div class="d-flex align-items-center gap-2 mt-auto">
                    <div class="bg-secondary rounded-circle bg-secondary bg-opacity-25"
                        style="width: 24px; height: 24px;">
                    </div>
                    <div class="bg-secondary placeholder col-6 rounded" style="height: 14px;"></div>
                </div>
            </div>
        </div>
    </div>

    <div v-else>
        <h1 class="mb-5 fw-bold text-truncate">
            {{ articleStore.article?.title }}
        </h1>
        <div class="card rounded h-100 mb-4 shadow-sm border z-index-1">
            <img :src="articleStore.article?.thumbnail" alt="Thumbnail" class="card-img-top object-fit-cover"
                style="height: 480px;" />
            <div class="card-body d-flex flex-column p-3">

                <div class="mt-auto d-flex align-items-center gap-2 mb-2">
                    <img :src="articleStore.article?.creator.avatar" alt="Creator Avatar" class="rounded-circle"
                        width="24" height="24" />
                    <span class="small text-secondary fw-medium">
                        {{ articleStore.article?.creator.firstName }} {{ articleStore.article?.creator.lastName }}
                    </span>
                </div>
                <small class="small text-secondary fw-medium">{{ formatDate(articleStore.article?.createdAt) }}</small>
            </div>
            <div>

            </div>
        </div>
        <p class="card-text text-muted text-justify mb-3 line-clamp-2 lh-lg">
            {{ articleStore.article?.content }}
        </p>
    </div>
</template>

<script setup>
import { useArticleStore } from '@/stores/article';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { formatDate } from '@/utils/dateFormat';

const articleStore = useArticleStore();
const route = useRoute();
const IsLoding = ref(false);

onMounted(async () => {
    try {
        IsLoding.value = true;
        await articleStore.fetchArticleById(route.params.id);
        console.log(articleStore.article);

    } finally {
        IsLoding.value = false;
    }
});




</script>

<style scoped>
.card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    overflow: hidden;
}

.card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.card-img-top {
    height: 480px;
    transition: transform 0.3s ease;
}

.card:hover .card-img-top {
    transform: scale(1.05);
}

.card-title {
    color: #1a1a1a;
    font-size: 1.125rem;
    line-height: 1.4;
    margin-bottom: 0.5rem;
}

.card-text {
    color: #666;
    font-size: 1.15rem;
    white-space: pre-line;
}

.text-justify {
    text-align: justify;
}

link.text-decoration-none:hover {
    text-decoration: none !important;
}

.card link:hover .card-title {
    color: #0056b3;
    transition: color 0.2s ease;
}

.rounded-circle {
    object-fit: cover;
}

.gap-2 {
    gap: 0.5rem;
}

@media (max-width: 768px) {
    .card-title {
        font-size: 1rem;
    }

    .card-text {
        font-size: 0.875rem;
    }
}

.card a:focus {
    outline: 2px solid #0056b3;
    outline-offset: 2px;
}

.card:hover {
    border-color: #dee2e6 !important;
}
</style>