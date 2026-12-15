export const models = {
  Asset: {
    fields: {
      id: 'uuid',
      asset_id: 'text',
      name: 'text',
      type: 'text',
      model: 'text',
    },
    primaryKey: 'id',
    required: ['id', 'asset_id', 'name', 'type', 'model'],
    unique: [
      {
        fields: ['asset_id'],
        normalization: 'trimmed-case-insensitive',
      },
    ],
    enums: {
      type: ['Vehicle', 'Equipment'],
    },
    relationships: {
      inspections: {
        type: 'hasMany',
        model: 'Inspection',
        foreignKey: 'asset_id',
        onDelete: 'block',
      },
    },
  },
  ChecklistItem: {
    fields: {
      id: 'uuid',
      asset_type: 'text',
      item_code: 'text',
      description: 'text',
    },
    primaryKey: 'id',
    required: ['id', 'asset_type', 'item_code', 'description'],
    unique: [
      {
        fields: ['asset_type', 'item_code'],
      },
    ],
    enums: {
      asset_type: ['Vehicle', 'Equipment'],
    },
    relationships: {
      inspectionResults: {
        type: 'hasMany',
        model: 'InspectionResult',
        foreignKey: 'checklist_item_id',
        onDelete: 'block',
      },
    },
  },
  Inspection: {
    fields: {
      id: 'uuid',
      asset_id: 'uuid',
      inspection_date: 'timestamp',
      status: 'text',
    },
    primaryKey: 'id',
    required: ['id', 'asset_id', 'inspection_date', 'status'],
    enums: {
      status: ['Draft', 'Submitted'],
    },
    relationships: {
      asset: {
        type: 'belongsTo',
        model: 'Asset',
        foreignKey: 'asset_id',
        onDelete: 'block',
      },
      inspectionResults: {
        type: 'hasMany',
        model: 'InspectionResult',
        foreignKey: 'inspection_id',
        onDelete: 'block',
      },
      deficiencies: {
        type: 'hasMany',
        model: 'Deficiency',
        foreignKey: 'inspection_id',
        onDelete: 'block',
      },
    },
  },
  InspectionResult: {
    fields: {
      id: 'uuid',
      inspection_id: 'uuid',
      checklist_item_id: 'uuid',
      result: 'text',
      na_reason: 'text',
    },
    primaryKey: 'id',
    required: ['id', 'inspection_id', 'checklist_item_id', 'result'],
    conditionalRequired: [
      {
        field: 'na_reason',
        when: {
          field: 'result',
          equals: 'N/A',
        },
      },
    ],
    enums: {
      result: ['Pass', 'Fail', 'N/A'],
    },
    relationships: {
      inspection: {
        type: 'belongsTo',
        model: 'Inspection',
        foreignKey: 'inspection_id',
        onDelete: 'block',
      },
      checklistItem: {
        type: 'belongsTo',
        model: 'ChecklistItem',
        foreignKey: 'checklist_item_id',
        onDelete: 'block',
      },
    },
  },
  Deficiency: {
    fields: {
      id: 'uuid',
      inspection_id: 'uuid',
      description: 'text',
      severity: 'text',
      status: 'text',
      resolution_notes: 'text',
      resolved_at: 'timestamp',
      created_at: 'timestamp',
    },
    primaryKey: 'id',
    required: ['id', 'inspection_id', 'description', 'severity', 'status', 'created_at'],
    conditionalRequired: [
      {
        field: 'resolution_notes',
        when: {
          field: 'status',
          equals: 'Resolved',
        },
      },
      {
        field: 'resolved_at',
        when: {
          field: 'status',
          equals: 'Resolved',
        },
      },
    ],
    enums: {
      severity: ['Critical', 'Noncritical'],
      status: ['Open', 'Resolved'],
    },
    relationships: {
      inspection: {
        type: 'belongsTo',
        model: 'Inspection',
        foreignKey: 'inspection_id',
        onDelete: 'block',
      },
    },
  },
};
