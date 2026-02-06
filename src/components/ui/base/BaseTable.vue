<template>

    <table class="table table-hover align-middle border">
        <thead class="table-light">
            <tr>
                <th v-for="col in columns" :key="col.key">
                    {{ col.label }}
                </th>
                <th class="text-center">Actions</th>
            </tr>
        </thead>
        <tbody v-if="isLoading">
            <tr v-for="n in 5" :key="n">
                <td :colspan="columns.length + 1">
                    <div class="placeholder-glow">
                        <span class="placeholder col-12"></span>
                    </div>
                </td>
            </tr>
        </tbody>
        <tbody v-else>
            <tr v-if="!items.length">
                <td :colspan="columns.length + 1" class="text-center py-5">
                    <p class="fw-semibold mb-0">No data found</p>
                </td>
            </tr>

            <tr v-for="item in items" :key="item.id">
                <td v-for="col in columns" :key="col.key">
                    <slot :name="`column-${col.key}`" :item="item">
                        {{ item[col.key] }}
                    </slot>
                </td>

                <td class="text-center">
                    <button class="btn btn-sm btn-outline-secondary me-2" @click="$emit('edit', item.id)">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" @click="$emit('delete', item.id)">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        </tbody>
    </table>
</template>

<script setup>
defineProps({
    columns: Array,
    items: Array,
    isLoading: Boolean,
})

defineEmits(['edit', 'delete'])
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

.table {
    margin-bottom: 0;
}

.table thead th {
    background-color: #f8f9fa;
    border-bottom: 2px solid #e9ecef;
    color: #1a1a1a;
    font-weight: 600;
    padding: 16px 20px;
    font-size: 14px;
}

.table tbody tr {
    border-bottom: 1px solid #e9ecef;
}

.table tbody tr:hover {
    background-color: #f8f9fa;
}

.table tbody td {
    padding: 16px 20px;
    color: #1a1a1a;
    vertical-align: middle;
}

.action-icons {
    display: flex;
    gap: 12px;
    justify-content: flex-end;
}

.icon-btn {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 18px;
    padding: 4px;
    transition: transform 0.2s;
}

.icon-btn:hover {
    transform: scale(1.1);
}

.icon-edit {
    color: #3b82f6;
}

.icon-delete {
    color: #ef4444;
}

.pagination-container {
    padding: 20px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: white;
    margin: 0 30px 30px 30px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.pagination-info {
    color: #6b7280;
    font-size: 14px;
}

.pagination {
    margin: 0;
}

.page-link {
    color: #6b7280;
    border: 1px solid #e5e7eb;
    padding: 8px 14px;
    margin: 0 2px;
    border-radius: 6px;
}

.page-link:hover {
    background-color: #f3f4f6;
    color: #3b82f6;
}

.page-item.active .page-link {
    background-color: #3b82f6;
    border-color: #3b82f6;
    color: white;
}

.page-item.disabled .page-link {
    background-color: #f9fafb;
    color: #d1d5db;
}
</style>