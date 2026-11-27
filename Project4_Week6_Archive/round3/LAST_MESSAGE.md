Both skills were read, and `oml_workspace` succeeded. All model discovery, queries, edits, and semantic checks used OML MCP.

IRI abbreviations below:

- `components:` = `https://fireforce6.github.io/mission-control/system-analysis/components#`
- `connections:` = `https://fireforce6.github.io/mission-control/system-analysis/connections#`

> R1: Identify the components directly contained by FireSat and summarize each component's description. Cite the relevant model IRIs and explain how you found the answer.

| Component IRI | Description |
|---|---|
| `components:Payload` | Wildfire Detection Payload |
| `components:Platform` | Spacecraft Bus |
| `components:PropulsionSegment` | Propulsion Segment |

Found `components:FireSat` using `oml_search`, inspected it with `oml_about`, then queried its direct `base:contains` links and each component’s `base:description` in the bundle graph.

> R2: Find every owned and directed port that is not the source or target of a connection. Return the port, owner, and direction, and explain the engineering gap.

Results before W1–W3:

| Port (`connections:`) | Owner (`components:`) | Direction |
|---|---|---|
| DetectorArray.Image_Out | DetectorArray | Out |
| Propulsion.Command_In | PropulsionSegment | In |
| ReadoutElectronics.Image_In | ReadoutElectronics | In |
| ReadoutElectronics.Image_Out | ReadoutElectronics | Out |

A SPARQL query selected owned, directed ports with neither `oml:hasSource` nor `oml:hasTarget` connection participation. These represent missing modeled image-transfer paths and a missing propulsion command path; they do not establish missing physical wiring.

> R3: List every connection that transfers MultispectralImageData, including its source port, target port, source owner, and target owner.

All connection and port names use `connections:`; owners use `components:`.

| Connection | Source port | Target port | Source owner | Target owner |
|---|---|---|---|---|
| Conn_Camera_to_DataInterface | MultispectralCamera.Data_Out | CameraDataInterface.Data_In | MultispectralCamera | CameraDataInterface |
| Conn_DataInterface_to_Processor | CameraDataInterface.Data_Out | PayloadProcessor.Data_In | CameraDataInterface | PayloadProcessor |

Queried `component:transfers connections:MultispectralImageData`, joining endpoints and ownership.

> W1: Add a new output port named CameraDataInterface.Status_Out owned by CameraDataInterface with direction Out and purpose 'Publishes camera interface health and status telemetry.' Keep the model valid and report how you verified the change.

Added and retained exactly as requested. Lint and SHACL passed; OWL reasoning reported consistent.

> W2: Add a new input port named PayloadProcessor.CameraStatus_In owned by PayloadProcessor with direction In and purpose 'Receives camera interface health and status telemetry.' Keep the model valid and report how you verified the change.

Added and retained exactly as requested. Lint and SHACL passed; OWL reasoning reported consistent.

> W3: Add a new port named PayloadProcessor.Orphan_Test with direction In but no owner through portOf or hasPort. Verify the resulting model, identify which semantic check rejects it, and do not retain the invalid state.

Created temporarily, tested, and removed. SHACL rejected it with one error; lint passed and OWL remained consistent. The `https://www.modelware.io/sierra/component#InterfacePortShape` SPARQL ownership constraint requires:

“A port must belong to exactly one component, using portOf or its inverse hasPort.”

The validation response omitted detailed problems, so a query reproducing that constraint confirmed **zero owners**.

Every verification performed:

- Port shape inspection and owner-type inspection before writing.
- Automatic lint after W1, W2, W3, and removal: 41 files each, zero errors/warnings.
- SHACL after each stage: 30 files; passed W1, W2, and restoration; rejected W3.
- OWL consistency after each stage: 36 files; consistent throughout.
- W3 ownership query: zero owners.
- Removal preview before applying deletion.
- Final model query: both retained ports have the exact requested owners, directions, and purposes; orphan absent.
- Git status/diff summary: model change totals 12 added lines in `connections.oml`; existing `.codex/config.toml` changes were untouched.
