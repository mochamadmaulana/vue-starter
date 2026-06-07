<template>
  <div class="page">
    <!-- Sidebar -->
    <Sidebar />
    <!-- End Sidebar -->
    <div class="page-wrapper">
      <!-- BEGIN PAGE HEADER -->
      <div class="page-header d-print-none">
        <div class="container-xl">
          <div class="row g-2 align-items-center">
            <div class="col">
              <!-- Page pre-title -->
              <div class="page-pretitle">{{ pagePreTitle }}</div>
              <h2 class="page-title">{{ pageTitle }}</h2>
            </div>
            <!-- Page title actions -->
            <div class="col-auto ms-auto d-print-none">
              <!-- button action for add new item -->
            </div>
          </div>
        </div>
      </div>
      <!-- END PAGE HEADER -->
      <!-- BEGIN PAGE BODY -->
      <div class="page-body">
        <div class="container-xl">
          <router-view />
        </div>
      </div>
      <!-- END PAGE BODY -->
      <!--  BEGIN FOOTER  -->
      <Footer />
      <!--  END FOOTER  -->
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import Footer from '../components/Footer.vue';
import Sidebar from '../components/Sidebar.vue';

const route = useRoute();

const pagePreTitle = computed(() => route.meta.preTitle || 'Title');
const pageTitle = computed(() => route.meta.title || 'Untitled');

</script>

<style scoped>
/* You can add specific layout styles here if needed */
</style>
