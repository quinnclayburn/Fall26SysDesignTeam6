import { getDeficiency, resolveDeficiency } from '../data.js';

export default {
  name: 'deficiency-detail-page-component',
  setup() {
    const route = VueRouter.useRoute();
    const state = Vue.reactive({
      record: null,
      loading: false,
      saving: false,
      error: '',
      resolutionNotes: '',
      success: null,
    });

    async function loadDeficiency() {
      state.loading = true;
      state.error = '';
      try {
        state.record = await getDeficiency(route.params.id);
      } catch (error) {
        state.error = `Could not load deficiency. ${error.message}`;
        state.record = null;
      } finally {
        state.loading = false;
      }
    }

    async function saveResolution() {
      state.error = '';
      if (!state.resolutionNotes.trim()) {
        state.error = 'Enter a resolution note before saving.';
        return;
      }
      state.saving = true;
      try {
        state.success = await resolveDeficiency(
          route.params.id,
          state.resolutionNotes,
        );
        await loadDeficiency();
      } catch (error) {
        state.error = `Could not resolve deficiency. ${error.message}`;
      } finally {
        state.saving = false;
      }
    }

    Vue.onMounted(loadDeficiency);
    return { state, loadDeficiency, saveResolution };
  },
  template: /* html */ `
    <section class="container page-content" aria-labelledby="deficiency-heading">
      <router-link v-if="state.record" :to="'/assets/' + state.record.asset.id">
        Back to asset
      </router-link>
      <p v-if="state.loading" class="message" role="status">Loading deficiency...</p>
      <div v-else-if="state.error && !state.record" class="message message-error" role="alert">
        <p>{{ state.error }}</p>
        <button class="btn btn-secondary" type="button" @click="loadDeficiency">Retry</button>
      </div>
      <p v-else-if="!state.record" class="message" role="alert">Deficiency not found.</p>
      <article v-else class="record-card">
        <h1 id="deficiency-heading">Deficiency {{ state.record.deficiency.id }}</h1>
        <dl class="record-fields">
          <div><dt>Asset</dt><dd>{{ state.record.asset.asset_id }} — {{ state.record.asset.name }}</dd></div>
          <div><dt>Severity</dt><dd>{{ state.record.deficiency.severity }}</dd></div>
          <div><dt>Description</dt><dd>{{ state.record.deficiency.description }}</dd></div>
          <div><dt>Status</dt><dd>{{ state.record.deficiency.status }}</dd></div>
        </dl>
        <router-link :to="'/inspections/' + state.record.deficiency.inspection_id">
          View originating inspection
        </router-link>
        <template v-if="state.record.deficiency.status === 'Open'">
          <form class="form-panel resolution-form" novalidate @submit.prevent="saveResolution">
            <div class="form-field">
              <label for="resolution-notes">Resolution note (required)</label>
              <textarea id="resolution-notes" v-model="state.resolutionNotes"
                rows="4" :aria-invalid="Boolean(state.error)"
                :aria-describedby="state.error ? 'resolution-error' : null"></textarea>
            </div>
            <p v-if="state.error" id="resolution-error" class="field-error" role="alert">
              {{ state.error }}
            </p>
            <button class="btn btn-primary" type="submit" :disabled="state.saving">
              {{ state.saving ? 'Saving...' : 'Resolve deficiency' }}
            </button>
          </form>
        </template>
        <template v-else>
          <p><strong>Resolution note:</strong> {{ state.record.deficiency.resolution_notes }}</p>
          <p><strong>Resolved at:</strong> {{ state.record.deficiency.resolved_at }}</p>
        </template>
        <section v-if="state.success" aria-live="polite">
          <h2>Resolved {{ state.success.deficiency.id }}</h2>
          <p>Updated readiness: {{ state.success.asset.readiness }}</p>
          <p v-if="state.success.remainingCritical.length">
            Remaining Open Critical deficiencies:
          </p>
          <ul v-if="state.success.remainingCritical.length">
            <li v-for="issue in state.success.remainingCritical" :key="issue.id">
              {{ issue.id }} — {{ issue.description }}
            </li>
          </ul>
          <p v-else>No Open Critical deficiencies remain.</p>
        </section>
      </article>
    </section>
  `,
};
