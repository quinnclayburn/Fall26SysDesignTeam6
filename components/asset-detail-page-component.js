import { getAsset } from '../data.js';
import PrototypeNoticeComponent from './prototype-notice-component.js';

export default {
  name: 'asset-detail-page-component',
  components: { PrototypeNoticeComponent },
  setup() {
    const route = VueRouter.useRoute();
    const state = Vue.reactive({ asset: null, loading: false, error: '' });

    async function loadAsset() {
      state.loading = true;
      state.error = '';
      try {
        state.asset = await getAsset(route.params.id);
      } catch (error) {
        state.asset = null;
        state.error = `Could not load this asset. ${error.message}`;
      } finally {
        state.loading = false;
      }
    }

    function statusClass(status) {
      return `status-${status.toLowerCase().replace(/\s+/g, '-')}`;
    }

    Vue.onMounted(loadAsset);
    return { state, loadAsset, statusClass };
  },
  template: /* html */ `
    <section class="container page-content" aria-labelledby="asset-detail-heading">
      <router-link to="/assets">Back to assets</router-link>
      <p v-if="state.loading" class="message" role="status">Loading asset...</p>
      <div v-else-if="state.error" class="message message-error" role="alert">
        <p>{{ state.error }}</p>
        <button class="btn btn-secondary" type="button" @click="loadAsset">Retry</button>
      </div>
      <p v-else-if="!state.asset" class="message" role="alert">Asset not found.</p>
      <template v-else>
        <div class="page-heading">
          <div>
            <h1 id="asset-detail-heading">{{ state.asset.asset_id }} — {{ state.asset.name }}</h1>
            <p>{{ state.asset.type }} · {{ state.asset.model }}</p>
          </div>
          <span class="status-indicator" :class="statusClass(state.asset.readiness)">
            {{ state.asset.readiness }}
          </span>
        </div>
        <p v-if="state.asset.readinessError" class="text-error" role="alert">
          {{ state.asset.readinessError }}
        </p>
        <prototype-notice-component />
        <div class="action-row">
          <router-link class="btn btn-primary"
            :to="'/assets/' + state.asset.id + '/inspections/new'">Start PMCS inspection</router-link>
        </div>
        <section aria-labelledby="deficiencies-heading">
          <h2 id="deficiencies-heading">Deficiencies</h2>
          <p v-if="state.asset.deficiencies.length === 0" class="message" role="status">
            No deficiencies have been reported.
          </p>
          <div v-else class="asset-list">
            <article v-for="deficiency in state.asset.deficiencies" :key="deficiency.id"
              class="record-card">
              <div class="record-heading">
                <h3>{{ deficiency.description }}</h3>
                <span class="status-indicator"
                  :class="deficiency.severity === 'Critical' ? 'status-not-ready' : 'status-attention-required'">
                  {{ deficiency.severity }} · {{ deficiency.status }}
                </span>
              </div>
              <p><strong>Deficiency ID:</strong> {{ deficiency.id }}</p>
              <router-link :to="'/inspections/' + deficiency.inspection_id">
                View originating inspection
              </router-link>
              <router-link :to="'/deficiencies/' + deficiency.id">
                View deficiency details
              </router-link>
            </article>
          </div>
        </section>
      </template>
    </section>
  `,
};
