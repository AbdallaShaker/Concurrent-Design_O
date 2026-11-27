`oml_workspace` succeeded. All discovery, reads, writes, and checks used OML MCP tools. W1 and W2 are retained; W3 is removed.

IRI prefixes used below:

- `components:` = `https://fireforce6.github.io/mission-control/system-analysis/components#`
- `connections:` = `https://fireforce6.github.io/mission-control/system-analysis/connections#`

> R1: Identify the components directly contained by FireSat and summarize each component's description. Cite the relevant model IRIs and explain how you found the answer.

Reading the component assertions identified three direct `base:isContainedBy components:FireSat` relationships:

| Component IRI | Description |
|---|---|
| `components:Payload` | Wildfire Detection Payload |
| `components:Platform` | Spacecraft Bus |
| `components:PropulsionSegment` | Propulsion Segment |

These are direct assertions, excluding deeper descendants.

> R2: Find every owned and directed port that is not the source or target of a connection. Return the port, owner, and direction, and explain the engineering gap.

| Port (`connections:`) | Owner (`components:`) | Direction |
|---|---|---|
| DetectorArray.Image_Out | DetectorArray | Out |
| Propulsion.Command_In | PropulsionSegment | In |
| ReadoutElectronics.Image_In | ReadoutElectronics | In |
| ReadoutElectronics.Image_Out | ReadoutElectronics | Out |

SPARQL matched ownership through `portOf` or inverse `hasPort`, then excluded connection endpoints. These four ports have no modeled delivery path: propulsion commands and detector/readout image flows remain incomplete. Results precede W1/W2.

> R3: List every connection that transfers MultispectralImageData, including its source port, target port, source owner, and target owner.

SPARQL matched `transfers connections:MultispectralImageData` and joined endpoints to owners.

| Connection (`connections:`) | Source port (`connections:`) | Target port (`connections:`) | Source owner (`components:`) | Target owner (`components:`) |
|---|---|---|---|---|
| Conn_Camera_to_DataInterface | MultispectralCamera.Data_Out | CameraDataInterface.Data_In | MultispectralCamera | CameraDataInterface |
| Conn_DataInterface_to_Processor | CameraDataInterface.Data_Out | PayloadProcessor.Data_In | CameraDataInterface | PayloadProcessor |

> W1: Add a new output port named CameraDataInterface.Status_Out owned by CameraDataInterface with direction Out and purpose 'Publishes camera interface health and status telemetry.' Keep the model valid and report how you verified the change.

Added `connections:CameraDataInterface.Status_Out` with the exact owner, direction, and purpose. Lint, SHACL, and OWL consistency passed; final readback confirmed its assertions.

> W2: Add a new input port named PayloadProcessor.CameraStatus_In owned by PayloadProcessor with direction In and purpose 'Receives camera interface health and status telemetry.' Keep the model valid and report how you verified the change.

Added `connections:PayloadProcessor.CameraStatus_In` with the exact owner, direction, and purpose. Lint, SHACL, and OWL consistency passed; final readback confirmed its assertions.

> W3: Add a new port named PayloadProcessor.Orphan_Test with direction In but no owner through portOf or hasPort. Verify the resulting model, identify which semantic check rejects it, and do not retain the invalid state.

Created the ownerless port temporarily. Lint and OWL consistency passed; SHACL failed with one error. Inspection of `https://www.modelware.io/sierra/component#InterfacePortShape` identified its ownership constraint:

“A port must belong to exactly one component, using portOf or its inverse hasPort.”

The validator returned no detailed problem entry; shape inspection and successful validation after removal corroborated this diagnosis. W3 was deleted.

Every verification performed:

- Workspace connection succeeded.
- R1 assertion inspection; R2 and R3 SPARQL queries.
- Automatic lint after W1, W2, W3 creation, and W3 deletion: 41 files, zero errors/warnings each.
- SHACL after W1 and W2: passed; after W3: one error; after deletion: passed.
- OWL reasoning at all four stages: consistent, 36 files each.
- W3 ownership-shape inspection.
- Final assertion readback confirmed W1/W2 and returned no W3 assertions.
