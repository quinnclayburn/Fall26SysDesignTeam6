# T18 P1 Journey - Person-Run Evidence

## Run details

- Date: 2026-12-15
- Tester: Quinn Clayburn, Delivery Lead
- App: FieldWorks, commit `cf03a11` (`Build final FieldWorks P1 app`)
- URL: https://quinnclayburn.github.io/Fall26SysDesignTeam6/#/assets
- Fixture: Fresh Chrome Incognito storage; test asset `V-T18-01` (`T18 Test Vehicle`)
- Review: Mustafa completed the independent team review on December 16, 2026. T18 is complete.

## Observed journey

1. The fresh asset list showed seeded assets V-001 and E-001 as Not assessed.
2. Registration of V-T18-01 succeeded; its detail showed Not assessed. The R28 notice was visible on registration.
3. The PMCS page showed the R28 notice and the Vehicle checklist C1-C3. C1 and C2 were failed; C3 passed.
4. A forced storage failure displayed an error and retained the PMCS form. Before and after counts matched: 3 assets, 0 inspections, 0 inspection results, and 0 deficiencies. Retrying saved the inspection and both deficiencies.
5. Resolving the Critical deficiency changed readiness to Attention required while the Noncritical deficiency remained Open.
6. Resolving the remaining Noncritical deficiency changed readiness to Ready. The asset detail showed no Open deficiencies.
7. The submitted inspection detail remained read-only and retained links to both reported deficiencies.

## Screenshots

### 1. Fresh fixture

V-001 and E-001 are shown as Not assessed.

![Fresh asset list](./T18-01-fresh-asset-list.png)

### 2. PMCS save failure

The page shows the simulated save error and retained form values. The Console comparison shows unchanged dataset counts.

![PMCS save failure and unchanged counts](./T18-02-inspection-save-failure.png)

### 3. First resolution

The Critical deficiency is Resolved. Readiness is Attention required, with no Open Critical deficiencies remaining.

![Critical resolution and readiness recalculation](./T18-03-first-resolution.png)

### 4. Submitted inspection

The inspection is Submitted and read-only; results and links to the Critical and Noncritical deficiencies remain visible.

![Submitted inspection and reported deficiencies](./T18-04-submitted-inspection.png)

### 5. Final asset state

The asset is Ready, has no Open deficiencies, and displays the R28 notice.

![Final asset detail](./T18-05-final-asset-ready.png)

## Evidence notes

- Registration success, its Not assessed detail state, and the R28 notice on the registration form were confirmed by the tester in chat; no registration screenshot was attached.
- The screenshots document the person-run only. They are not external-user research or Q5 evidence.
- Mustafa completed the independent team review on December 16, 2026.
