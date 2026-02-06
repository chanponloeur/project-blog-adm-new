<template>
    <div class="container">
        <div class="row justify-content-center align-items-center min-vh-100">
            <div class="col-md-8 col-lg-6 text-center">
                <div class="error-template">
                    <h1 class="display-1 fw-bold text-primary">404</h1>
                    <h2 class="mb-4">Page Not Found</h2>
                    <p class="lead text-muted mb-4">
                        Oops! The page you are looking for doesn't exist or has been moved.
                    </p>
                    <div class="d-grid gap-2 d-md-flex justify-content-md-center">
                        <button @click="goHome" class="btn btn-primary btn-lg px-4">
                            <i class="bi bi-house-door"></i> Go Home
                        </button>
                        <button @click="goBack" class="btn btn-outline-secondary btn-lg px-4">
                            <i class="bi bi-arrow-left"></i> Go Back
                        </button>
                    </div>
                    <div class="mt-5">
                        <p class="text-muted small">
                            Error Code: 404 | Page Not Found
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { useRouter } from 'vue-router';

    const router = useRouter();

    const goHome = () => {
        router.push('/');
    };

    const goBack = () => {
        router.go(-1);
    };
    
</script>

<style scoped>
.min-vh-100 {
    min-height: 100vh;
}

.display-1 {
    font-size: 8rem;
    line-height: 1;
}

@media (max-width: 768px) {
    .display-1 {
        font-size: 5rem;
    }
}
</style>
