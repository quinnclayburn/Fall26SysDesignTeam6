import { getAssets } from '../data.js';

export default {
  name: 'asset-list-page-component',
  setup() {
    const state = Vue.reactive({ assets: [], loading: false, error: '' });

    async function loadAssets() {
      state.loading = true;
      state.error = '';
      try {
        state.assets = await getAssets();
      } catch (error) {
        state.error = `Could not load assets. ${error.message}`;
        state.assets = [];
      } finally {
        state.loading = false;
      }
    }

    function statusClass(status) {
      return `status-${status.toLowerCase().replace(/\s+/g, '-')}`;
    }

    Vue.onMounted(loadAssets);
    return { state, loadAssets, statusClass };
  },
  template: /* html */ `
    <section class="container page-content" aria-labelledby="assets-heading">
      <div class="page-heading">
        <div>
          <h1 id="assets-heading">Assets</h1>
          <p>Registered vehicles and equipment.</p>
        </div>
        <router-link class="btn btn-primary" to="/assets/new">Register asset</router-link>
      </div>

      <p v-if="state.loading" class="message" role="status">Loading assets...</p>
      <div v-else-if="state.error" class="message message-error" role="alert">
        <p>{{ state.error }}</p>
        <button class="btn btn-secondary" type="button" @click="loadAssets">Retry</button>
      </div>
      <p v-else-if="state.assets.length === 0" class="message" role="status">
        No assets are registered.
      </p>
      <div v-else class="asset-list">
        <article v-for="asset in state.assets" :key="asset.id" class="record-card">
          <div class="record-heading">
            <h2>{{ asset.asset_id }} — {{ asset.name }}</h2>
            <span class="status-indicator" :class="statusClass(asset.readiness)">
              {{ asset.readiness }}
            </span>
          </div>
          <dl class="record-fields">
            <div><dt>Type</dt><dd>{{ asset.type }}</dd></div>
            <div><dt>Model</dt><dd>{{ asset.model }}</dd></div>
          </dl>
          <p v-if="asset.readinessError" class="text-error" role="alert">
            {{ asset.readinessError }}
          </p>
          <router-link :to="'/assets/' + asset.id">View asset details</router-link>
        </article>
      </div>
    </section>
  `,
};
