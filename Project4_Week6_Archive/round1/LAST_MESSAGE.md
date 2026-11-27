### R1 — Components directly contained by FireSat

| Component IRI | Model description |
|---|---|
| `https://fireforce6.github.io/mission-control/system-analysis/components#Payload` | Wildfire Detection Payload |
| `https://fireforce6.github.io/mission-control/system-analysis/components#Platform` | Spacecraft Bus |
| `https://fireforce6.github.io/mission-control/system-analysis/components#PropulsionSegment` | Propulsion Segment |

I searched the model for direct containment assertions and found three `base:isContainedBy FireSat` statements. I read `base:description` from each matching component in [components.oml](/D:/System_Engineering_OML/sierra-method-Assignments-worktrees/project4-week6/src/model/oml/fireforce6.github.io/mission-control/system-analysis/components.oml:8). FireSat’s IRI is `https://fireforce6.github.io/mission-control/system-analysis/components#FireSat`.

### R2 — Owned, directed ports with no connection

| Port | Owner | Direction | Engineering gap |
|---|---|---|---|
| `Propulsion.Command_In` | `PropulsionSegment` | `In` | No modeled source supplies propulsion commands. |
| `DetectorArray.Image_Out` | `DetectorArray` | `Out` | No modeled connection carries analog detector samples to readout. |
| `ReadoutElectronics.Image_In` | `ReadoutElectronics` | `In` | No modeled source supplies the analog readout input. |
| `ReadoutElectronics.Image_Out` | `ReadoutElectronics` | `Out` | No modeled destination receives the digitized image output. |

I resolved ownership through both `portOf` and inverse `hasPort`, then checked each directed port against every `Connection` source and target in the baseline model.

### R3 — Connections transferring `MultispectralImageData`

| Connection | Source port | Target port | Source owner | Target owner |
|---|---|---|---|---|
| `Conn_Camera_to_DataInterface` | `MultispectralCamera.Data_Out` | `CameraDataInterface.Data_In` | `MultispectralCamera` | `CameraDataInterface` |
| `Conn_DataInterface_to_Processor` | `CameraDataInterface.Data_Out` | `PayloadProcessor.Data_In` | `CameraDataInterface` | `PayloadProcessor` |

These were the two `Connection` instances whose `component:transfers` value was `MultispectralImageData`.

### W1 — Camera interface status output

Added `CameraDataInterface.Status_Out`, owned by `CameraDataInterface` through `component:portOf`, with direction `Out` and purpose “Publishes camera interface health and status telemetry.” `oml lint`, `oml validate --only`, and `oml reason --only` all passed.

### W2 — Payload processor status input

Added `PayloadProcessor.CameraStatus_In`, owned by `PayloadProcessor` through `component:portOf`, with direction `In` and purpose “Receives camera interface health and status telemetry.” All three CLI checks passed again.

### W3 — Ownerless port test

Temporarily added `PayloadProcessor.Orphan_Test` with direction `In` and no ownership assertion. `oml validate --only` exited with one error. The [SHACL port ownership check](/D:/System_Engineering_OML/sierra-method-Assignments-worktrees/project4-week6/src/method/md/www.modelware.io/sierra/system-analysis/interface-ports.md:61) requires exactly one distinct owner through `portOf` or inverse `hasPort`. The test port had zero. Lint and OWL reasoning passed during the test. I removed the test port and reran all three checks successfully. `git diff --check` also passed.

### Files changed

The only tracked file I changed was [connections.oml](/D:/System_Engineering_OML/sierra-method-Assignments-worktrees/project4-week6/src/model/oml/fireforce6.github.io/mission-control/system-analysis/connections.oml:228), which retains the two status ports. The CLI also wrote generated reasoning artifacts under `build/owl`. The three experiment-control deletions are still in place. No MCP server or OML skill was used. No commit or push was made.