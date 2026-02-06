<template>
    <div class="card border rounded">
        <router-link :to="`/article.preview/${id}`" class="link text-decoration-none text-dark d-flex flex-column h-100">
            <img :src="thumbnail" alt="Thumbnail" class="card-img-top object-fit-cover" style="height: 280px;" />
            <div class="card-body d-flex flex-column p-3">
                <h5 class="card-title fw-bold text-truncate">
                    {{ title }}
                </h5>
                <p class="card-text text-muted text-justify mb-3 line-clamp-2">
                    {{ content }}
                </p>
                <div class="mt-auto d-flex align-items-center gap-2">
                    <img :src="creatorAvatar" alt="Creator Avatar" class="rounded-circle" width="24"
                        height="24" />
                    <span class="small text-secondary fw-medium">
                        {{ creator }}
                    </span>
                </div>
            </div>
        </router-link>
    </div>
</template>

<script setup>

const props = defineProps({
    id: {
        type: Number,
        required: true
    },
    title: {
        type: String,
        default: 'Article Title'
    },
    content: {
        type: String,
        default: 'This is a static preview of the article content. It will show only a couple of lines.'
    },
    thumbnail: {
        type: String,
        default: 'https://i.pinimg.com/736x/4b/64/88/4b64889d358844f4dc024d2ecd1ed609.jpg'
    },
    creator: {
        type: String,
        default: 'John Doe'
    },
    creatorAvatar: {
        type: String,
        default: 'https://i.pravatar.cc/300'
    }

})


</script>


<style scoped>
/* Article Card Styles */

.card {
    height: 450px;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    overflow: hidden;
}

.card:hover {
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
    font-size: 0.9375rem;
    line-height: 1.6;
}

.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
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