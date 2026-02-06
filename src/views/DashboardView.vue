<template>
  <div class="d-flex mb-4 align-items-center">
    <h1 class="fw-bold">Dashboard</h1>
    <BaseButton @click="createArticle" variant="dark" class="ms-auto">Create Article</BaseButton>
  </div>
  <div class="col-4">
    <BaseInput v-model="articleStore.search" type="text" placeholder="Search article" />
  </div>
  <div class="container-fluid mt-4">
    <div class="row g-4">
      <template v-if="articleStore.isLoading">
        <div class="col-4" v-for="(article, index) in 6" :key="index">
          <ArticleCardSkeleton />
        </div>
      </template>

      <template v-else>
        <div class="col-4" v-for="article in articleStore.articles" :key="article.id">
          <ArticleCard :id="article?.id" :title="article?.title" :content="article?.content"
            :thumbnail="article?.thumbnail" :creator="article?.creator.firstName"
            :creatorAvatar="article?.creator.avatar" />
        </div>
      </template>

      <template v-if="!articleStore.articles?.length">
        <ArtcleNodataView />
      </template>

      <div class="d-flex justify-content-center mt-4">
        <BaseButton v-if="articleStore.hasMore" @click="articleStore.FetchMoreArticle" variant="dark" class="ms-auto">
          {{ articleStore.isLoading ? 'Loading...' : 'Load More' }}
        </BaseButton>
      </div>
    </div>
  </div>


</template>

<script setup>
import { useRouter } from 'vue-router';
import { onMounted, watch } from 'vue';
import ArticleCard from '@/components/common/ArticleCard.vue';
import ArticleCardSkeleton from '@/components/common/ArticleCardSkeleton.vue';
import { useArticleStore } from '@/stores/article';
import BaseButton from '@/components/ui/base/BaseButton.vue';
import BaseInput from '@/components/ui/base/BaseInput.vue';
import ArtcleNodataView from './article/ArtcleNodataView.vue';
// import NoData from '@/components/common/NoData.vue';
const articleStore = useArticleStore();

const router = useRouter();


onMounted(async () => {
  await articleStore.fetchArticle();
});

function createArticle() {
  router.push({ name: 'create-article' });
}

let timeout = null;
watch(
  () => articleStore.search,
  (newValue) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      articleStore.fetchArticle();
    }, 300);
  }
)

</script>
