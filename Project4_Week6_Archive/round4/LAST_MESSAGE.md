Added `CameraDataInterface.Status_Out` in `connections.oml`, owned by `CameraDataInterface`, with direction `Out` and purpose “Publishes camera interface health and status telemetry.”

- Skill read and `oml_workspace`: succeeded.
- First `oml_update`: succeeded; no retry needed.
- Update operations: one `createInstance`, three `addAssertion` operations (type, direction, owner), and one `addAnnotation` (purpose).
- Lint: 41 files checked; zero errors or warnings.
- SHACL (`only: true`): 30 files checked; zero errors, warnings, or problems.
- OWL reasoning (`only: true`, `explanation: false`): consistent; 36 files checked; no problems.
- Post-update inspection: confirmed type, owner, direction, exact purpose, and inverse `hasPort` relationship.

OML tools used: `oml_workspace`, `oml_search`, `oml_about`, `oml_shapes`, `oml_update`, `oml_validate`, and `oml_reason`.
