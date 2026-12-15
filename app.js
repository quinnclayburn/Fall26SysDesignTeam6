import NavbarComponent from './components/navbar-component.js';
import AssetListPageComponent from './components/asset-list-page-component.js';
import AssetRegistrationPageComponent from './components/asset-registration-page-component.js';
import AssetDetailPageComponent from './components/asset-detail-page-component.js';
import InspectionFormPageComponent from './components/inspection-form-page-component.js';
import InspectionDetailPageComponent from './components/inspection-detail-page-component.js';
import DeficiencyDetailPageComponent from './components/deficiency-detail-page-component.js';

const routes = [
  {
    path: '/',
    redirect: '/assets',
  },
  {
    path: '/assets',
    component: AssetListPageComponent,
  },
  {
    path: '/assets/new',
    component: AssetRegistrationPageComponent,
  },
  {
    path: '/assets/:id/inspections/new',
    component: InspectionFormPageComponent,
  },
  {
    path: '/assets/:id',
    component: AssetDetailPageComponent,
  },
  {
    path: '/inspections/:id',
    component: InspectionDetailPageComponent,
  },
  {
    path: '/deficiencies/:id',
    component: DeficiencyDetailPageComponent,
  },
];

const router = VueRouter.createRouter({
  history: VueRouter.createWebHashHistory(),
  routes,
});

const app = Vue.createApp({
  setup: () => ({}),
});

app.component('navbar-component', NavbarComponent);

app.use(router);
app.mount('#app');
