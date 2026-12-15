import { createAsset } from '../data.js';
import PrototypeNoticeComponent from './prototype-notice-component.js';

export default {
  name: 'asset-registration-page-component',
  components: { PrototypeNoticeComponent },
  setup() {
    const router = VueRouter.useRouter();
    const form = Vue.reactive({ asset_id: '', name: '', type: '', model: '' });
    const errors = Vue.reactive({});
    const state = Vue.reactive({ saving: false, error: '' });

    function validate() {
      for (const key of Object.keys(errors)) {
        delete errors[key];
      }
      state.error = '';
      for (const field of ['asset_id', 'name', 'type', 'model']) {
        if (!form[field].trim()) {
          errors[field] = 'This field is required.';
        }
      }
      if (form.type && !['Vehicle', 'Equipment'].includes(form.type)) {
        errors.type = 'Choose Vehicle or Equipment.';
      }
      return Object.keys(errors).length === 0;
    }

    async function saveAsset() {
      if (!validate()) {
        return;
      }
      state.saving = true;
      try {
        const asset = await createAsset(form);
        await router.push(`/assets/${asset.id}`);
      } catch (error) {
        state.error = error.message;
      } finally {
        state.saving = false;
      }
    }

    return { form, errors, state, saveAsset };
  },
  template: /* html */ `
    <section class="container page-content" aria-labelledby="registration-heading">
      <router-link to="/assets">Back to assets</router-link>
      <h1 id="registration-heading">Register asset</h1>
      <prototype-notice-component />

      <p class="required-note">All fields are required.</p>
      <p v-if="state.error" class="text-error" role="alert">{{ state.error }}</p>
      <form class="form-panel" novalidate @submit.prevent="saveAsset">
        <div class="form-field">
          <label for="asset-id">Asset ID</label>
          <input id="asset-id" v-model="form.asset_id" required
            :aria-invalid="Boolean(errors.asset_id)"
            :aria-describedby="errors.asset_id ? 'asset-id-error asset-id-guidance' : 'asset-id-guidance'" />
          <p id="asset-id-guidance" class="field-help">
            Enter an existing asset ID or assign a unique ID (for example, V-001 or E-001).
          </p>
          <p v-if="errors.asset_id" id="asset-id-error" class="field-error" role="alert">
            {{ errors.asset_id }}
          </p>
        </div>
        <div class="form-field">
          <label for="asset-name">Asset name</label>
          <input id="asset-name" v-model="form.name" required
            :aria-invalid="Boolean(errors.name)"
            :aria-describedby="errors.name ? 'asset-name-error' : null" />
          <p v-if="errors.name" id="asset-name-error" class="field-error" role="alert">
            {{ errors.name }}
          </p>
        </div>
        <div class="form-field">
          <label for="asset-type">Asset type</label>
          <select id="asset-type" v-model="form.type" required
            :aria-invalid="Boolean(errors.type)"
            :aria-describedby="errors.type ? 'asset-type-error' : null">
            <option value="">Choose a type</option>
            <option value="Vehicle">Vehicle</option>
            <option value="Equipment">Equipment</option>
          </select>
          <p v-if="errors.type" id="asset-type-error" class="field-error" role="alert">
            {{ errors.type }}
          </p>
        </div>
        <div class="form-field">
          <label for="asset-model">Model</label>
          <input id="asset-model" v-model="form.model" required
            :aria-invalid="Boolean(errors.model)"
            :aria-describedby="errors.model ? 'asset-model-error' : null" />
          <p v-if="errors.model" id="asset-model-error" class="field-error" role="alert">
            {{ errors.model }}
          </p>
        </div>
        <button class="btn btn-primary" type="submit" :disabled="state.saving">
          {{ state.saving ? 'Saving...' : 'Save asset' }}
        </button>
      </form>
    </section>
  `,
};
