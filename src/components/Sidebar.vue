<template>
  <aside class="navbar navbar-vertical navbar-expand-lg" data-bs-theme="dark">
    <div class="container-fluid">
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#sidebar-menu"
        aria-controls="sidebar-menu" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <h1 class="navbar-brand">
        <a href="javascript:void(0)">
          <img src="/template/dist/img/logo/logo_200.png" alt="Logo" class="navbar-brand-image">
          <span class="fst-italic ms-2">Lanara</span>
        </a>
      </h1>
      <div class="collapse navbar-collapse" id="sidebar-menu">
        <ul class="navbar-nav">
          <!-- Dashboard -->
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#navbar-base" data-bs-toggle="dropdown" data-bs-auto-close="false"
              role="button" aria-expanded="false">
              <span class="nav-link-icon d-md-none d-lg-inline-block">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                  class="icon icon-tabler icons-tabler-outline icon-tabler-layout-dashboard">
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
                  <path d="M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
                  <path d="M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
                  <path d="M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
                </svg>
              </span>
              <span class="nav-link-title position-relative pe-2">
                Dashboard
              </span>
            </a>
            <div class="dropdown-menu show">
              <div class="dropdown-menu-columns">
                <div class="dropdown-menu-column">
                  <RouterLink to="/dashboard/overview" class="dropdown-item">
                    Overview
                  </RouterLink>
                  <RouterLink to="/dashboard/analytics" class="dropdown-item">
                    Analytics
                  </RouterLink>
                </div>
              </div>
            </div>
          </li>
          <!-- End Dashboard -->
          <!-- ERP -->
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#navbar-base" data-bs-toggle="dropdown" data-bs-auto-close="false"
              role="button" aria-expanded="false">
              <span class="nav-link-icon d-md-none d-lg-inline-block">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                  class="icon icon-tabler icons-tabler-outline icon-tabler-building">
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M3 21l18 0" />
                  <path d="M9 8l1 0" />
                  <path d="M9 12l1 0" />
                  <path d="M9 16l1 0" />
                  <path d="M14 8l1 0" />
                  <path d="M14 12l1 0" />
                  <path d="M14 16l1 0" />
                  <path d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16" />
                </svg>
              </span>
              <span class="nav-link-title position-relative pe-2">
                ERP
              </span>
            </a>
            <div class="dropdown-menu">
              <div class="dropdown-menu-columns">
                <div class="dropdown-menu-column">
                  <RouterLink to="/erp/company" class="dropdown-item">
                    Company
                  </RouterLink>
                  <RouterLink to="/erp/merchant" class="dropdown-item">
                    Merchant
                  </RouterLink>
                  <RouterLink to="/erp/warehouse" class="dropdown-item">
                    Warehouse
                  </RouterLink>
                  <RouterLink to="/erp/department" class="dropdown-item">
                    Department
                  </RouterLink>
                  <RouterLink to="/erp/employee" class="dropdown-item">
                    Employee
                  </RouterLink>
                  <RouterLink to="/erp/user" class="dropdown-item">
                    User
                  </RouterLink>
                  <RouterLink to="/erp/role-permission" class="dropdown-item">
                    Role & Permission
                  </RouterLink>
                  <RouterLink to="/erp/approval-workflow" class="dropdown-item">
                    Approval Workflow
                  </RouterLink>
                  <RouterLink to="/erp/system-setting" class="dropdown-item">
                    System Setting
                  </RouterLink>
                </div>
              </div>
            </div>
          </li>
          <!-- End ERP -->
        </ul>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>