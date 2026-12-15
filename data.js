import { models } from './data/models.js';

const STORAGE_KEY = 'fieldworks:v1:dataset';
let lastValidDataset = null;
const COLLECTION_FILES = {
  assets: 'assets',
  checklistItems: 'checklistItems',
  inspections: 'inspections',
  inspectionResults: 'inspectionResults',
  deficiencies: 'deficiencies',
};

function requireText(value, label) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${label} is required.`);
  }
}

function requireDate(value, label) {
  if (typeof value !== 'string' || Number.isNaN(Date.parse(value))) {
    throw new Error(`${label} must be a valid timestamp.`);
  }
}

function requireUnique(rows, field, label, normalize) {
  const seen = new Set();
  for (const row of rows) {
    const raw = row[field];
    const key = normalize ? normalize(raw) : raw;
    if (seen.has(key)) {
      throw new Error(`${label} must be unique.`);
    }
    seen.add(key);
  }
}

function validateDataset(dataset, { allowInvalidSeverity = false } = {}) {
  if (!dataset || typeof dataset !== 'object' || Array.isArray(dataset)) {
    throw new Error('Stored FieldWorks data must be a JSON object.');
  }

  for (const name of Object.keys(COLLECTION_FILES)) {
    if (!Array.isArray(dataset[name])) {
      throw new Error(`Stored ${name} data must be an array.`);
    }
  }

  const {
    assets,
    checklistItems,
    inspections,
    inspectionResults,
    deficiencies,
  } = dataset;

  for (const asset of assets) {
    for (const field of models.Asset.required) {
      requireText(asset[field], `Asset ${field}`);
    }
    if (!models.Asset.enums.type.includes(asset.type)) {
      throw new Error('Asset type must be Vehicle or Equipment.');
    }
  }
  requireUnique(assets, 'id', 'Asset ID');
  requireUnique(assets, 'asset_id', 'Asset identifier', (value) => value.trim().toLowerCase());

  for (const item of checklistItems) {
    for (const field of models.ChecklistItem.required) {
      requireText(item[field], `Checklist item ${field}`);
    }
    if (!models.ChecklistItem.enums.asset_type.includes(item.asset_type)) {
      throw new Error('Checklist item asset_type must be Vehicle or Equipment.');
    }
  }
  requireUnique(checklistItems, 'id', 'Checklist item ID');
  const checklistKeys = new Set();
  for (const item of checklistItems) {
    const key = `${item.asset_type}:${item.item_code}`;
    if (checklistKeys.has(key)) {
      throw new Error('Checklist item codes must be unique within an asset type.');
    }
    checklistKeys.add(key);
  }

  for (const inspection of inspections) {
    for (const field of models.Inspection.required) {
      requireText(inspection[field], `Inspection ${field}`);
    }
    requireDate(inspection.inspection_date, 'Inspection date');
    if (!models.Inspection.enums.status.includes(inspection.status)) {
      throw new Error('Inspection status must be Draft or Submitted.');
    }
  }
  requireUnique(inspections, 'id', 'Inspection ID');

  const assetIds = new Set(assets.map((asset) => asset.id));
  const inspectionIds = new Set(inspections.map((inspection) => inspection.id));
  const checklistItemIds = new Set(checklistItems.map((item) => item.id));
  for (const inspection of inspections) {
    if (!assetIds.has(inspection.asset_id)) {
      throw new Error('Inspection references an asset that does not exist.');
    }
  }

  for (const result of inspectionResults) {
    for (const field of models.InspectionResult.required) {
      requireText(result[field], `Inspection result ${field}`);
    }
    if (!inspectionIds.has(result.inspection_id)) {
      throw new Error('Inspection result references an inspection that does not exist.');
    }
    if (!checklistItemIds.has(result.checklist_item_id)) {
      throw new Error('Inspection result references a checklist item that does not exist.');
    }
    if (!models.InspectionResult.enums.result.includes(result.result)) {
      throw new Error('Inspection result must be Pass, Fail, or N/A.');
    }
    if (result.result === 'N/A') {
      requireText(result.na_reason, 'Not applicable reason');
    }
  }
  requireUnique(inspectionResults, 'id', 'Inspection result ID');

  for (const deficiency of deficiencies) {
    for (const field of models.Deficiency.required) {
      if (field === 'severity' && allowInvalidSeverity) {
        continue;
      }
      requireText(deficiency[field], `Deficiency ${field}`);
    }
    if (!inspectionIds.has(deficiency.inspection_id)) {
      throw new Error('Deficiency references an inspection that does not exist.');
    }
    if (!models.Deficiency.enums.status.includes(deficiency.status)) {
      throw new Error('Deficiency status must be Open or Resolved.');
    }
    if (
      !models.Deficiency.enums.severity.includes(deficiency.severity) &&
      !allowInvalidSeverity
    ) {
      throw new Error('Deficiency severity must be Critical or Noncritical.');
    }
    requireDate(deficiency.created_at, 'Deficiency creation time');
    if (deficiency.status === 'Resolved') {
      requireText(deficiency.resolution_notes, 'Resolution note');
      requireDate(deficiency.resolved_at, 'Resolution time');
    }
  }
  requireUnique(deficiencies, 'id', 'Deficiency ID');
}

function unavailableReadiness(dataset, error) {
  return dataset.assets.map((asset) => ({
    ...asset,
    readiness: 'Status unavailable',
    readinessError: `Readiness inputs could not be loaded: ${error.message}`,
  }));
}

async function loadSeedDataset() {
  const entries = await Promise.all(
    Object.entries(COLLECTION_FILES).map(async ([collection, file]) => {
      const response = await fetch(`data/${file}.json`);
      if (!response.ok) {
        throw new Error(`Could not load data/${file}.json (${response.status}).`);
      }
      return [collection, await response.json()];
    }),
  );
  return Object.fromEntries(entries);
}

async function loadDataset() {
  let serialized;
  try {
    serialized = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    throw new Error(`Browser storage is unavailable: ${error.message}`);
  }

  if (serialized !== null) {
    let dataset;
    try {
      dataset = JSON.parse(serialized);
    } catch (error) {
      throw new Error(`Stored FieldWorks data is not valid JSON: ${error.message}`);
    }
    validateDataset(dataset, { allowInvalidSeverity: true });
    lastValidDataset = dataset;
    return dataset;
  }

  const dataset = await loadSeedDataset();
  validateDataset(dataset, { allowInvalidSeverity: true });
  lastValidDataset = dataset;
  return dataset;
}

function saveDataset(dataset) {
  validateDataset(dataset);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataset));
  } catch (error) {
    throw new Error(`Could not save FieldWorks data: ${error.message}`);
  }
  lastValidDataset = dataset;
}

function inspectionsForAsset(dataset, assetId) {
  return dataset.inspections.filter((inspection) => inspection.asset_id === assetId);
}

function deficienciesForAsset(dataset, assetId) {
  const inspectionIds = new Set(
    inspectionsForAsset(dataset, assetId).map((inspection) => inspection.id),
  );
  return dataset.deficiencies.filter((deficiency) =>
    inspectionIds.has(deficiency.inspection_id),
  );
}

function readinessForAsset(dataset, asset) {
  const assetInspections = inspectionsForAsset(dataset, asset.id);
  const assetDeficiencies = deficienciesForAsset(dataset, asset.id);
  const openDeficiencies = assetDeficiencies.filter(
    (deficiency) => deficiency.status === 'Open',
  );

  const invalidSeverity = openDeficiencies.find(
    (deficiency) => !models.Deficiency.enums.severity.includes(deficiency.severity),
  );
  if (invalidSeverity) {
    return {
      readiness: 'Status unavailable',
      readinessError: `Deficiency ${invalidSeverity.id} has an invalid severity.`,
    };
  }

  if (openDeficiencies.some((deficiency) => deficiency.severity === 'Critical')) {
    return { readiness: 'Not ready', readinessError: '' };
  }

  if (!assetInspections.some((inspection) => inspection.status === 'Submitted')) {
    return { readiness: 'Not assessed', readinessError: '' };
  }

  if (openDeficiencies.some((deficiency) => deficiency.severity === 'Noncritical')) {
    return { readiness: 'Attention required', readinessError: '' };
  }

  return { readiness: 'Ready', readinessError: '' };
}

function withReadiness(dataset, asset) {
  return { ...asset, ...readinessForAsset(dataset, asset) };
}

function inspectionView(dataset, inspection) {
  const asset = dataset.assets.find((row) => row.id === inspection.asset_id);
  const results = dataset.inspectionResults
    .filter((row) => row.inspection_id === inspection.id)
    .map((row) => ({
      ...row,
      checklist_item: dataset.checklistItems.find(
        (item) => item.id === row.checklist_item_id,
      ),
    }));
  const linkedDeficiencies = dataset.deficiencies.filter(
    (row) => row.inspection_id === inspection.id,
  );
  return { inspection, asset, results, deficiencies: linkedDeficiencies };
}

// GET /assets
export async function getAssets() {
  try {
    const dataset = await loadDataset();
    return dataset.assets.map((asset) => withReadiness(dataset, asset));
  } catch (error) {
    if (!lastValidDataset) {
      throw error;
    }
    return unavailableReadiness(lastValidDataset, error);
  }
}

// GET /assets/{id}
export async function getAsset(id) {
  let dataset;
  let readinessError = null;
  try {
    dataset = await loadDataset();
  } catch (error) {
    if (!lastValidDataset) {
      throw error;
    }
    dataset = lastValidDataset;
    readinessError = error;
  }
  const asset = dataset.assets.find((row) => row.id === id);
  if (!asset) {
    if (readinessError) {
      throw readinessError;
    }
    return null;
  }
  const deficiencies = deficienciesForAsset(dataset, asset.id)
    .filter((deficiency) => deficiency.status === 'Open')
    .map((deficiency) => ({
      ...deficiency,
      inspection: dataset.inspections.find(
        (inspection) => inspection.id === deficiency.inspection_id,
      ),
    }));
  const readiness = readinessError
    ? {
        readiness: 'Status unavailable',
        readinessError: `Readiness inputs could not be loaded: ${readinessError.message}`,
      }
    : readinessForAsset(dataset, asset);
  return { ...asset, ...readiness, deficiencies };
}

// GET /assets/{id}/checklist
export async function getChecklistForAsset(id) {
  const dataset = await loadDataset();
  const asset = dataset.assets.find((row) => row.id === id);
  if (!asset) {
    return null;
  }
  const items = dataset.checklistItems.filter(
    (item) => item.asset_type === asset.type,
  );
  if (items.length === 0) {
    throw new Error(`No checklist items are configured for ${asset.type}.`);
  }
  return items;
}

// POST /assets
export async function createAsset(fields) {
  const asset_id = typeof fields.asset_id === 'string' ? fields.asset_id.trim() : '';
  const name = typeof fields.name === 'string' ? fields.name.trim() : '';
  const type = typeof fields.type === 'string' ? fields.type.trim() : '';
  const model = typeof fields.model === 'string' ? fields.model.trim() : '';

  requireText(asset_id, 'Asset ID');
  requireText(name, 'Asset name');
  requireText(model, 'Asset model');
  if (!models.Asset.enums.type.includes(type)) {
    throw new Error('Choose Vehicle or Equipment.');
  }

  const dataset = await loadDataset();
  const duplicate = dataset.assets.some(
    (asset) => asset.asset_id.trim().toLowerCase() === asset_id.toLowerCase(),
  );
  if (duplicate) {
    throw new Error('An asset with this ID already exists.');
  }

  const asset = {
    id: crypto.randomUUID(),
    asset_id,
    name,
    type,
    model,
  };
  const next = { ...dataset, assets: [...dataset.assets, asset] };
  saveDataset(next);
  return withReadiness(next, asset);
}

// POST /assets/{id}/inspections
export async function submitInspection(assetId, fields) {
  requireText(fields.inspection_id, 'Inspection ID');
  const dataset = await loadDataset();
  const asset = dataset.assets.find((row) => row.id === assetId);
  if (!asset) {
    throw new Error('Asset not found.');
  }
  if (dataset.inspections.some((row) => row.id === fields.inspection_id)) {
    throw new Error('This Inspection ID has already been submitted.');
  }

  const items = dataset.checklistItems.filter(
    (item) => item.asset_type === asset.type,
  );
  if (!Array.isArray(fields.results) || fields.results.length !== items.length) {
    throw new Error('Complete every checklist item before saving.');
  }

  const resultsById = new Map(
    fields.results.map((result) => [result.checklist_item_id, result]),
  );
  if (resultsById.size !== items.length || items.some((item) => !resultsById.has(item.id))) {
    throw new Error('Each applicable checklist item must have exactly one result.');
  }

  const inspection = {
    id: fields.inspection_id,
    asset_id: asset.id,
    inspection_date: new Date().toISOString(),
    status: 'Submitted',
  };
  const results = [];
  const newDeficiencies = [];

  for (const item of items) {
    const answer = resultsById.get(item.id);
    if (!models.InspectionResult.enums.result.includes(answer.result)) {
      throw new Error(`${item.item_code}: choose Pass, Fail, or N/A.`);
    }
    const result = {
      id: crypto.randomUUID(),
      inspection_id: inspection.id,
      checklist_item_id: item.id,
      result: answer.result,
    };
    if (answer.result === 'N/A') {
      requireText(answer.na_reason, `${item.item_code} N/A reason`);
      result.na_reason = answer.na_reason.trim();
    }
    results.push(result);

    if (answer.result === 'Fail') {
      requireText(answer.description, `${item.item_code} deficiency description`);
      if (!models.Deficiency.enums.severity.includes(answer.severity)) {
        throw new Error(`${item.item_code}: choose Critical or Noncritical severity.`);
      }
      newDeficiencies.push({
        id: crypto.randomUUID(),
        inspection_id: inspection.id,
        description: answer.description.trim(),
        severity: answer.severity,
        status: 'Open',
        created_at: new Date().toISOString(),
      });
    }
  }

  const next = {
    ...dataset,
    inspections: [...dataset.inspections, inspection],
    inspectionResults: [...dataset.inspectionResults, ...results],
    deficiencies: [...dataset.deficiencies, ...newDeficiencies],
  };
  saveDataset(next);
  return {
    ...inspectionView(next, inspection),
    readiness: readinessForAsset(next, asset),
  };
}

// GET /inspections/{id}
export async function getInspection(id) {
  const dataset = await loadDataset();
  const inspection = dataset.inspections.find((row) => row.id === id);
  return inspection ? inspectionView(dataset, inspection) : null;
}

// GET /deficiencies/{id}
export async function getDeficiency(id) {
  const dataset = await loadDataset();
  const deficiency = dataset.deficiencies.find((row) => row.id === id);
  if (!deficiency) {
    return null;
  }
  const inspection = dataset.inspections.find(
    (row) => row.id === deficiency.inspection_id,
  );
  const asset = dataset.assets.find((row) => row.id === inspection.asset_id);
  return {
    deficiency,
    inspection,
    asset: withReadiness(dataset, asset),
    remainingCritical: deficienciesForAsset(dataset, asset.id).filter(
      (row) => row.status === 'Open' && row.severity === 'Critical',
    ),
  };
}

// PATCH /deficiencies/{id}
export async function resolveDeficiency(id, resolutionNotes) {
  requireText(resolutionNotes, 'Resolution note');
  const dataset = await loadDataset();
  const deficiency = dataset.deficiencies.find((row) => row.id === id);
  if (!deficiency) {
    return null;
  }
  if (deficiency.status !== 'Open') {
    throw new Error('This deficiency is already resolved.');
  }

  const updated = {
    ...deficiency,
    status: 'Resolved',
    resolution_notes: resolutionNotes.trim(),
    resolved_at: new Date().toISOString(),
  };
  const next = {
    ...dataset,
    deficiencies: dataset.deficiencies.map((row) => (row.id === id ? updated : row)),
  };
  saveDataset(next);
  const inspection = next.inspections.find(
    (row) => row.id === updated.inspection_id,
  );
  const asset = next.assets.find((row) => row.id === inspection.asset_id);
  return {
    deficiency: updated,
    asset: withReadiness(next, asset),
    remainingCritical: deficienciesForAsset(next, asset.id).filter(
      (row) => row.status === 'Open' && row.severity === 'Critical',
    ),
  };
}

export function resetData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    throw new Error(`Could not reset FieldWorks data: ${error.message}`);
  }
}
