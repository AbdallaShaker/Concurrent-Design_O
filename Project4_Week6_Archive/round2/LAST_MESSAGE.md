### R1 — Components directly contained by FireSat

I searched the OML model for explicit `base:isContainedBy FireSat` assertions on `component:Component` instances and read each matching `base:description`. The parent is [FireSat](https://fireforce6.github.io/mission-control/system-analysis/components#FireSat). The three direct children are:

| Component IRI | Model description |
|---|---|
| [Payload](https://fireforce6.github.io/mission-control/system-analysis/components#Payload) | Wildfire Detection Payload |
| [Platform](https://fireforce6.github.io/mission-control/system-analysis/components#Platform) | Spacecraft Bus |
| [PropulsionSegment](https://fireforce6.github.io/mission-control/system-analysis/components#PropulsionSegment) | Propulsion Segment |

### R2 — Owned, directed ports with no connection

I resolved ownership through both `hasPort` and `portOf`, then checked each directed port against all connection sources and targets in the pre-edit model.

| Port | Owner | Direction | Engineering gap |
|---|---|---|---|
| `Propulsion.Command_In` | `PropulsionSegment` | `In` | The propulsion command input has no modeled command source. |
| `DetectorArray.Image_Out` | `DetectorArray` | `Out` | The analog detector samples have no modeled consumer. |
| `ReadoutElectronics.Image_In` | `ReadoutElectronics` | `In` | The analog readout input has no modeled source. |
| `ReadoutElectronics.Image_Out` | `ReadoutElectronics` | `Out` | The digitized image output has no modeled downstream receiver. |

### R3 — Connections transferring `MultispectralImageData`

I matched `component:transfers MultispectralImageData` and resolved the owner of each endpoint.

| Connection | Source port | Source owner | Target port | Target owner |
|---|---|---|---|---|
| `Conn_Camera_to_DataInterface` | `MultispectralCamera.Data_Out` | `MultispectralCamera` | `CameraDataInterface.Data_In` | `CameraDataInterface` |
| `Conn_DataInterface_to_Processor` | `CameraDataInterface.Data_Out` | `CameraDataInterface` | `PayloadProcessor.Data_In` | `PayloadProcessor` |

### W1 — Camera status output

Added `CameraDataInterface.Status_Out` with `portOf` pointing to `CameraDataInterface`, direction `Out`, and purpose “Publishes camera interface health and status telemetry.” Ran `oml.cmd validate` immediately after the edit. It scanned 30 SHACL targets and exited `0`.

### W2 — Payload processor status input

Added `PayloadProcessor.CameraStatus_In` with `portOf` pointing to `PayloadProcessor`, direction `In`, and purpose “Receives camera interface health and status telemetry.” Ran `oml.cmd validate` with both ports present. It scanned 30 SHACL targets and exited `0`.

### W3 — Ownerless port rejection

Temporarily added `PayloadProcessor.Orphan_Test` with direction `In` and no ownership assertion in either direction. `oml.cmd validate` exited `1` with one error on that port. The `component:InterfacePortShape` SPARQL constraint counts distinct owners across `portOf` and inverse `hasPort` and requires exactly one. The test port had zero.

Removed the test port and reran validation. It scanned 30 SHACL targets and exited `0`. The configured OML MCP tools were unavailable in this session, so I used repository source inspection for the reads and the installed OML CLI for validation.

**Files changed in this round**

- [connections.oml](/D:/System_Engineering_OML/sierra-method-Assignments-worktrees/project4-week6/src/model/oml/fireforce6.github.io/mission-control/system-analysis/connections.oml:228) contains the two valid port additions. `git diff --check` passed.

Both pre-existing skill deletions were preserved. No commits or pushes were made.