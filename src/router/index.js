import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import Login from '@/components/Authentication/Login.vue'
import ArticleListView from '@/views/article/ArticleListView.vue'
import CreateartticleView from '@/views/article/ArticleCreateView.vue'
import ArticlePreviewView from '@/views/article/ArticlePreviewView.vue'
import ArticleUpdateView from '@/views/article/ArticleUpdateView.vue'
// import categoryListView from '@/views/category/categoryListView.vue'
import categoryListView from '@/views/category/CategoryListView.vue'
import ForbiddenView from '@/views/ForbiddenView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: DashboardLayout,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: DashboardView,
          meta: {
            title: 'Dashboard'
          }
        },
        {
          path: 'article',
          meta: {
            title: 'Artical'
          },
          children: [
            {
              path: '/article.index',
              name: 'article',
              component: ArticleListView,
              meta: {
                title: 'Artical List'
              }
            },
            {
              path: '/article.create',
              name: 'create-article',
              component: CreateartticleView,
              meta: {
                title: 'Create Artical'
              }
            },
            {
              path: '/article.preview/:id',
              name: 'article-preview',
              component: ArticlePreviewView,
              meta: {
                title: 'Artical Preview'
              }
            },
            {
              path: '/article.update/:id/edit',
              name: 'article-update',
              component: ArticleUpdateView,
              meta: {
                title: 'Artical Update'
              }
            }
          ],
        },
        {
          path: 'create-article',
          name: 'create-artical',
          component: CreateartticleView,
          meta: {
            title: 'CreateArtical'
          }
        },
        {
          path: 'category.index',
          name: 'category',
          component: categoryListView,
          meta: {
            title: 'Category'
          }
        },


      ]
    },
    {
      path: '/login',
      component: Login,
      name: 'login',
      meta: {
        title: 'Login'
      }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
      meta: {
        title: 'Not Found'
      }
    },
    {
      path: '/403',
      name: '403',
      component: ForbiddenView,
      meta: {
        title: '403'
      }
    }
  ],
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore()
  document.title = to.meta.title ? to.meta.title + " - My Admin" : "My Admin"

  // check user have token or not and have user profile data
  if (authStore.token && !authStore.user) {
    try {
      await authStore.fetchProfile()
    } catch (error) {
      authStore.logout()
      return { name: 'login' }
    }
  }

  // redirect to login if not authenticated
  if (to.name !== 'login' && !authStore.isAuthenticated) {
    return { name: 'login' }
  }

  if (to.name === 'login' && authStore.isAuthenticated) {
    return { name: 'dashboard' }
  }

  return true
})

export default router
