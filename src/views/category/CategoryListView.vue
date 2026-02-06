<template>
    <div class="container-fluid">
        <div class="header-section">
            <h1>Categories</h1>
            <BaseButton @click="handleCreate" class="btn btn-create">Create Categories</BaseButton>
        </div>

        <div class="table-container">

            <BaseTable :columns="columns" :items="categoryStore.categories" :isLoading="isLoading" @delete="onDelete"
                @edit="onUpdate">
                <template #column-category="{ item }">
                    <span class="badge p-2 text-black">
                        {{ item.name }}
                    </span>
                </template>
            </BaseTable>
        </div>
        <div>
            <!-- <button class="btn btn-primary" @click="Lo">Load More</button> -->
        </div>

        <BaseModel :showModel="showModel" title="Delete Category">
            <template #content>
                <p>Are you sure you want to delete this category?</p>
            </template>

            <template #footer>
                <BaseButton variant="outline-secondary" @click="showModel = false">
                    Cancel
                </BaseButton>
                <BaseButton :disabled="isLoading" variant="danger" @click="ComfirmDeleteCategory(id)">
                    {{ isLoading ? 'Deleting...' : 'Delete' }}
                </BaseButton>
            </template>
        </BaseModel>

        <BaseModel :showModel="showModelupdate" title="Update Category">
            <template #content>
                <BaseInput v-model="categoryname" type="text" placeholder="Enter category name" label="Category Name" />
            </template>

            <template #footer>
                <BaseButton variant="outline-secondary" @click="showModelupdate = false">
                    Cancel
                </BaseButton>
                <BaseButton :disabled="isLoading" variant="success" @click="ComfirmUpdateCategory">
                    {{ isLoading ? 'Updating...' : 'Update' }}
                </BaseButton>
            </template>
        </BaseModel>

        <BaseModel :showModel="showModelCreate" title="Create Category">
            <template #content>
                <BaseInput v-model="categoryname" type="text" placeholder="Enter category name" label="Category Name" />
            </template>

            <template #footer>
                <BaseButton variant="outline-secondary" @click="showModelCreate = false">
                    Cancel
                </BaseButton>
                <BaseButton :disabled="isLoading" variant="success" @click="ComfirmCreateCategory">
                    {{ isLoading ? 'Creating...' : 'Create' }}
                </BaseButton>
            </template>
        </BaseModel>

    </div>
</template>


<script setup>
import BaseButton from '@/components/ui/base/BaseButton.vue';
import BaseTable from '@/components/ui/base/BaseTable.vue';
import { ref, onMounted } from 'vue';
import { useCategoryStore } from '@/stores/category';
import BaseInput from '@/components/ui/base/BaseInput.vue';


const categoryStore = useCategoryStore();
const isLoading = ref(false)
const showModel = ref(false);
const showModelupdate = ref(false);
const showModelCreate = ref(false);
const seletedID = ref(null);
const categoryname = ref('');

const columns = [
    { key: 'category', label: 'Category' },
]

onMounted(async () => {
    try {
        isLoading.value = true
        await categoryStore.fetCategory();
        console.table(categoryStore.categories.name)
    } finally {
        isLoading.value = false
    }
})

function onDelete(id) {
    showModel.value = !showModel.value;
    seletedID.value = id;

}

const ComfirmDeleteCategory = async () => {
    try {
        isLoading.value = true
        await categoryStore.DeleteCategory(seletedID.value);
        isLoading.value = false
        showModel.value = false;
    } catch (err) {
        console.log(err);
    } finally {
        await categoryStore.fetCategory();
    }
}

const onUpdate = async (id) => {
    showModelupdate.value = !showModelupdate.value;
    seletedID.value = id;
    await categoryStore.fetCategoryById(seletedID.value);
    console.log(seletedID.value);
    categoryname.value = categoryStore.category.name
}

const ComfirmUpdateCategory = async () => {
    try {
        isLoading.value = true
        await categoryStore.UpdateCategory(seletedID.value, {
            name: categoryname.value
        });
    } finally {
        await categoryStore.fetCategory();
        showModelupdate.value = false
        isLoading.value = false
    }
}

const handleCreate = () => {
    categoryname.value = ''
    showModelCreate.value = !showModelCreate.value
}

const ComfirmCreateCategory = async () => {
    try {
        isLoading.value = true
        await categoryStore.CreateCategory({
            name: categoryname.value
        });
        console.log(categoryname.value);
    } finally {
        await categoryStore.fetCategory();
        showModelCreate.value = false
        isLoading.value = false
    }
}

</script>

<style scoped>
.header-section {
    background-color: #e8eaf0;
    padding: 20px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #d0d4dd;
}

.header-section h1 {
    font-size: 32px;
    font-weight: 700;
    margin: 0;
    color: #1a1a1a;
}

.btn-create {
    background-color: #3b82f6;
    color: white;
    border: none;
    padding: 10px 24px;
    border-radius: 8px;
    font-weight: 500;
    font-size: 15px;
}

.btn-create:hover {
    background-color: #2563eb;
}

.table-container {
    background-color: white;
    margin: 30px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    overflow: hidden;
}

</style>