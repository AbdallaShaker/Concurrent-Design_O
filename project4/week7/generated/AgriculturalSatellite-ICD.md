# Interface Control Document: Egypt Agricultural Earth Observation Satellite

Complete satellite system studied in the CDF mission-analysis session.

System owner: **Systems discipline**. This document is generated from the CDF model; edit the model, not this file.

| Subsystems | Parts | Total mass | Interfaces | Open ports | Elements without an owner |
| --- | --- | --- | --- | --- | --- |
| 5 | 9 | not entered (0 of 9 parts weighed) | 5 | 1 | 3 |

## 1. Product breakdown

### Attitude and Orbit Control Subsystem

Determines and controls attitude for nadir-pointing imaging.

Responsible discipline: **unassigned**. Subsystem mass: **not entered** (0 of 2 parts weighed).

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Reaction Wheel | unassigned | not entered | none |
| Star Tracker | unassigned | not entered | StarTracker.Attitude_Out (Out) |

### Communication Subsystem

Downlinks payload data and telemetry to the ground station.

Responsible discipline: **Communications discipline**. Subsystem mass: **not entered** (0 of 2 parts weighed).

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Transceiver | Communications discipline | not entered | Transceiver.RF_Out (Out), Transceiver.Data_In (In) |
| Communication Antenna | Communications discipline | not entered | Antenna.RF_In (In) |

### Electrical Power Subsystem

Generates, stores and distributes electrical power.

Responsible discipline: **Power discipline**. Subsystem mass: **not entered** (0 of 2 parts weighed).

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Solar Array | Power discipline | not entered | none |
| Battery Unit | Power discipline | not entered | Battery.Power_Out (Out) |

### On Board Data Handling Subsystem

Stores mission data and runs on-board command and data handling.

Responsible discipline: **Systems discipline**. Subsystem mass: **not entered** (0 of 1 parts weighed).

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| On Board Computer | Systems discipline | not entered | OBC.Data_Out (Out), OBC.Data_In (In) |

### Payload Subsystem

Acquires and pre-processes multispectral crop imagery.

Responsible discipline: **Payload discipline**. Subsystem mass: **not entered** (0 of 2 parts weighed).

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Payload Data Processor | Payload discipline | not entered | Processor.Data_Out (Out), Processor.Data_In (In) |
| Multispectral Camera | Payload discipline | not entered | Camera.Power_In (In), Camera.Data_Out (Out) |

## 2. Interfaces

| Interface | From (port, part, discipline) | To (port, part, discipline) | Carries | Coordination |
| --- | --- | --- | --- | --- |
| Battery_to_Camera | Battery.Power_Out, Battery Unit, Power discipline | Camera.Power_In, Multispectral Camera, Payload discipline | Regulated power | No recorded exchange |
| Transceiver_to_Antenna | Transceiver.RF_Out, Transceiver, Communications discipline | Antenna.RF_In, Communication Antenna, Communications discipline | RF signal | Same discipline |
| OBC_to_Transceiver | OBC.Data_Out, On Board Computer, Systems discipline | Transceiver.Data_In, Transceiver, Communications discipline | Downlink frames | No recorded exchange |
| Processor_to_OBC | Processor.Data_Out, Payload Data Processor, Payload discipline | OBC.Data_In, On Board Computer, Systems discipline | Processed image data | No recorded exchange |
| Camera_to_Processor | Camera.Data_Out, Multispectral Camera, Payload discipline | Processor.Data_In, Payload Data Processor, Payload discipline | Raw image data | Same discipline |

"No recorded exchange" means the two disciplines are connected in hardware but no data exchange between their activities is on record yet.

## 3. Open points
- Port **StarTracker.Attitude_Out** (Out) on Star Tracker is not connected.
- **Star Tracker** has no responsible discipline.
- **Attitude and Orbit Control Subsystem** has no responsible discipline.
- **Reaction Wheel** has no responsible discipline.
- Interface **Battery_to_Camera**: no recorded exchange.
- Interface **OBC_to_Transceiver**: no recorded exchange.
- Interface **Processor_to_OBC**: no recorded exchange.
