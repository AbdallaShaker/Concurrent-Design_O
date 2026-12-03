# Requirements specification: GroundStation discipline

Discipline lead: **GroundStation discipline expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | 5 | 0 | 0 | 0 | 0 | 0 |

## 1. Mission requirements

| ID | Requirement | Applies to |
| --- | --- | --- |
| PILOT1-MREQ-9 | The ground station shall provide payload data and telemetry reception from satellite in addition to commands transmission to satellite | - |
| PILOT1-MREQ-11 | The ground station shall provide authentication and confidentiality for the uplink commands of the control communication channel | - |

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-63 | The ground station shall communicate with satellite TT&C subsystem through an S-Band frequency range control channel | PILOT1-MREQ-9 | Ground Segment | - |
| PILOT1-SYSREQ-64 | The ground station shall communicate with satellite DTS subsystem through an X-Band frequency range data transmission channel | PILOT1-MREQ-9 | Ground Segment | - |
| PILOT1-SYSREQ-65 | The ground station shall communicate with the satellite TT&C subsystem using the CCSDS TM/TC RF communication protocol | PILOT1-MREQ-9 | Ground Segment | - |
| PILOT1-SYSREQ-66 | The ground station shall communicate with the satellite DTS subsystem using the CCSDS AOS RF communication protocol | PILOT1-MREQ-9 | Ground Segment | - |
| PILOT1-SYSREQ-68 | The ground station shall provide authentication and confidentiality for the uplink commands of the control communication channel | PILOT1-MREQ-11 | Ground Segment | - |

## 3. Subsystem requirements

This discipline answers for no subsystem requirement.

## 4. Open points

- No open points.
