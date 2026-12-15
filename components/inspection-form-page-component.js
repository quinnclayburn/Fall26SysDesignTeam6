import { getAsset, getChecklistForAsset, submitInspection } from '../data.js';
import PrototypeNoticeComponent from './prototype-notice-component.js';

export default {
  name: 'inspection-form-page-component',
  components: { PrototypeNoticeComponent },
  setup() {
    const route = VueRouter.useRoute();
    const router = VueRouter.useRouter();
    const state = Vue.reactive({
      asset: null,
      items: [],
      answers: {},
      errors: {},
      loading: false,
      saving: false,
      error: '',
    });
    const inspectionId = crypto.randomUUID();

    async function loadForm() {
      state.loading = true;
      state.error = '';
      try {
        state.asset = await getAsset(route.params.id);
        if (!state.asset) {
          state.error = 'Asset not found.';
          return;
        }
        state.items = await getChecklistForAsset(route.params.id);
        state.answers = Object.fromEntries(
          state.items.map((item) => [
            item.id,
            { result: '', na_reason: '', description: '', severity: '' },
          ]),
        );
      } catch (error) {
        state.error = `Could not load the inspection form. ${error.message}`;
      } finally {
        state.loading = false;
      }
    }

    function validate() {
      state.errors = {};
      for (const item of state.items) {
        const answer = state.answers[item.id];
        const errors = [];
        if (!answer.result) {
          errors.push('Choose Pass, Fail, or N/A.');
        } else if (answer.result === 'N/A' && !answer.na_reason.trim()) {
          errors.push('Explain why this item does not apply.');
        } else if (answer.result === 'Fail') {
          if (!answer.description.trim()) {
            errors.push('Enter a deficiency description.');
          }
          if (!answer.severity) {
            errors.push('Choose Critical or Noncritical severity.');
          }
        }
        if (errors.length) {
          state.errors[item.id] = errors;
        }
      }
      return Object.keys(state.errors).length === 0;
    }

    async function saveInspection() {
      state.error = '';
      if (!validate()) {
        state.error = 'Review the highlighted checklist items before saving.';
        return;
      }
      state.saving = true;
      try {
        const result = await submitInspection(route.params.id, {
          inspection_id: inspectionId,
          results: state.items.map((item) => ({
            checklist_item_id: item.id,
            ...state.answers[item.id],
          })),
        });
        await router.push(`/inspections/${result.inspection.id}`);
      } catch (error) {
        state.error = `Could not save inspection. ${error.message}`;
      } finally {
        state.saving = false;
      }
    }

    Vue.onMounted(loadForm);
    return { state, saveInspection };
  },
  template: /* html */ `
    <section class="container page-content" aria-labelledby="inspection-heading">
      <router-link v-if="state.asset" :to="'/assets/' + state.asset.id">Back to asset</router-link>
      <p v-if="state.loading" class="message" role="status">Loading checklist...</p>
      <p v-else-if="state.error && !state.items.length" class="text-error" role="alert">
        {{ state.error }}
      </p>
      <template v-else-if="state.asset">
        <h1 id="inspection-heading">PMCS inspection: {{ state.asset.asset_id }}</h1>
        <p>{{ state.asset.name }} · {{ state.asset.type }} · {{ state.asset.model }}</p>
        <prototype-notice-component />
        <p v-if="state.error" class="text-error" role="alert">{{ state.error }}</p>
        <form class="form-panel" novalidate @submit.prevent="saveInspection">
          <fieldset v-for="item in state.items" :key="item.id" class="checklist-item">
            <legend><strong>{{ item.item_code }}:</strong> {{ item.description }}</legend>
            <div class="form-field">
              <label :for="'result-' + item.id">Result</label>
              <select :id="'result-' + item.id" v-model="state.answers[item.id].result"
                :aria-invalid="Boolean(state.errors[item.id])"
                :aria-describedby="state.errors[item.id] ? 'errors-' + item.id : null">
                <option value="">Choose a result</option>
                <option value="Pass">Pass</option>
                <option value="Fail">Fail</option>
                <option value="N/A">Not applicable</option>
              </select>
            </div>
            <div v-if="state.answers[item.id].result === 'N/A'" class="form-field">
              <label :for="'reason-' + item.id">Reason this item does not apply</label>
              <input :id="'reason-' + item.id" v-model="state.answers[item.id].na_reason"
                :aria-invalid="Boolean(state.errors[item.id])"
                :aria-describedby="state.errors[item.id] ? 'errors-' + item.id : null" />
            </div>
            <template v-if="state.answers[item.id].result === 'Fail'">
              <div class="form-field">
                <label :for="'description-' + item.id">Deficiency description</label>
                <textarea :id="'description-' + item.id"
                  v-model="state.answers[item.id].description" rows="3"
                  :aria-invalid="Boolean(state.errors[item.id])"
                  :aria-describedby="state.errors[item.id] ? 'errors-' + item.id : null"></textarea>
              </div>
              <div class="form-field">
                <label :for="'severity-' + item.id">Severity</label>
                <select :id="'severity-' + item.id" v-model="state.answers[item.id].severity"
                  :aria-invalid="Boolean(state.errors[item.id])"
                  :aria-describedby="state.errors[item.id] ? 'errors-' + item.id : null">
                  <option value="">Choose a severity</option>
                  <option value="Critical">Critical</option>
                  <option value="Noncritical">Noncritical</option>
                </select>
                <p class="field-help">
                  Critical means the deficiency prevents safe or intended operation.
                </p>
              </div>
            </template>
            <ul v-if="state.errors[item.id]" :id="'errors-' + item.id"
              class="field-error" role="alert">
              <li v-for="message in state.errors[item.id]" :key="message">{{ message }}</li>
            </ul>
          </fieldset>
          <button class="btn btn-primary" type="submit" :disabled="state.saving">
            {{ state.saving ? 'Saving inspection...' : 'Save inspection' }}
          </button>
        </form>
      </template>
    </section>
  `,
};
