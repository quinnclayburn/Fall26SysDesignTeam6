import { getInspection } from '../data.js';

export default {
  name: 'inspection-detail-page-component',
  setup() {
    const route = VueRouter.useRoute();
    const state = Vue.reactive({ record: null, loading: false, error: '' });
    const inspectionDate = Vue.computed(() =>
      state.record
        ? new Date(state.record.inspection.inspection_date).toLocaleString()
        : '',
    );

    async function loadInspection() {
      state.loading = true;
      state.error = '';
      try {
        state.record = await getInspection(route.params.id);
      } catch (error) {
        state.error = `Could not load inspection. ${error.message}`;
        state.record = null;
      } finally {
        state.loading = false;
      }
    }

    Vue.onMounted(loadInspection);
    return { state, loadInspection, inspectionDate };
  },
  template: /* html */ `
    <section class="container page-content" aria-labelledby="inspection-detail-heading">
      <router-link v-if="state.record" :to="'/assets/' + state.record.asset.id">
        Back to asset
      </router-link>
      <p v-if="state.loading" class="message" role="status">Loading inspection...</p>
      <div v-else-if="state.error" class="message message-error" role="alert">
        <p>{{ state.error }}</p>
        <button class="btn btn-secondary" type="button" @click="loadInspection">Retry</button>
      </div>
      <p v-else-if="!state.record" class="message" role="alert">Inspection not found.</p>
      <article v-else class="record-card">
        <h1 id="inspection-detail-heading">Inspection {{ state.record.inspection.id }}</h1>
        <p><strong>Asset:</strong> {{ state.record.asset.asset_id }} — {{ state.record.asset.name }}</p>
        <p><strong>Date:</strong> {{ inspectionDate }}</p>
        <p><strong>Status:</strong> {{ state.record.inspection.status }}</p>
        <h2>Checklist results</h2>
        <dl class="record-fields">
          <div v-for="result in state.record.results" :key="result.id">
            <dt>{{ result.checklist_item.item_code }} — {{ result.checklist_item.description }}</dt>
            <dd>{{ result.result }}<span v-if="result.na_reason">: {{ result.na_reason }}</span></dd>
          </div>
        </dl>
        <h2>Reported deficiencies</h2>
        <ul v-if="state.record.deficiencies.length">
          <li v-for="deficiency in state.record.deficiencies" :key="deficiency.id">
            <router-link :to="'/deficiencies/' + deficiency.id">
              {{ deficiency.id }} — {{ deficiency.severity }} — {{ deficiency.description }}
            </router-link>
          </li>
        </ul>
        <p v-else>No deficiencies were reported for this inspection.</p>
        <p class="field-help">Submitted inspection answers are read-only.</p>
      </article>
    </section>
  `,
};
