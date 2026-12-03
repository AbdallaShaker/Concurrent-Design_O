# Requirements specification: Data handling discipline

Discipline lead: **Data handling expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 7 | 16 | 5 | 2 | 0 | 1 |

## 1. Mission requirements

This discipline answers for no mission requirement.

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-8 | The satellite shall have an OBC subsystem with power consumption not more than 21 W with margin 5% | PILOT1-MREQ-1 | On Board Computer Subsystem | at most 21 W |
| PILOT1-SYSREQ-20 | The satellite shall have an OBC subsystem with mass not more than 14 kg with margin 5% | PILOT1-MREQ-2 | On Board Computer Subsystem | at most 14 kg |
| PILOT1-SYSREQ-26 | The satellite shall have a CAN internal bus Interface | PILOT1-MREQ-2 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-SYSREQ-27 | The satellite shall have a CAN internal bus interface speed of 500 kbps | PILOT1-MREQ-2 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-SYSREQ-28 | The satellite shall have an OBC subsystem with flash memory size not less than 16 MBytes | PILOT1-MREQ-2 | On Board Computer Subsystem | - |
| PILOT1-SYSREQ-29 | The satellite shall have an OBC subsystem with processor throughput MIPS not less than 1300 MIPS | PILOT1-MREQ-2 | On Board Computer Subsystem | - |
| PILOT1-SYSREQ-30 | The satellite shall have an OBC subsystem with ram memory size not less than 2 MBytes | PILOT1-MREQ-2 | On Board Computer Subsystem | - |

## 3. Subsystem requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-OBCREQ-01 | OBC shall achieve a reliability of 0.98 over the satellite's 5-year mission lifetime. | PILOT1-RELREQ-5 | On Board Computer Subsystem | at least 0.98 |
| PILOT1-OBCREQ-02 | OBC shall have working temperature in range of (-20°C to +50°C) | PILOT1-SYSREQ-12 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-03 | OBC shall have mass that less than 14 Kg | PILOT1-SYSREQ-20 | On Board Computer Subsystem | at most 14 kg |
| PILOT1-OBCREQ-04 | OBC shall have volume less than or equal TDB | PILOT1-SYSREQ-20 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-05 | OBC Shall have power consumption less than 10 Watt | PILOT1-SYSREQ-8 | On Board Computer Subsystem | at most 10 W |
| PILOT1-OBCREQ-06 | OBC shall collect real-time telemetry (TBR) data from other subsystems every 90 Seconds (TBR) | PILOT1-SYSREQ-51 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-07 | OBC shall have memory storage for persevering its telemetry data | PILOT1-SYSREQ-51 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-08 | OBC shall use the RS485 bus to send telemetry to GCS through TT&C | PILOT1-SYSREQ-51 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-09 | The OBC shall send the ACK to GS for the received Packets from GS | PILOT1-SYSREQ-51 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-10 | OBC shall be switched on after separation from launch vehicle by power subsystem | PILOT1-SYSREQ-1 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-11 | OBC shall Control the Heaters On/OFF through the power subsystem. | PILOT1-SYSREQ-1 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-12 | OBC shall Set the operation modes of the subsystems according to time tag commands form ground station. | PILOT1-SYSREQ-1 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-13 | The switching between modes shall be according to the command from the OBC or ground control station. | PILOT1-SYSREQ-1 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-14 | OBC shall receive the Sync/ PPS from the GNSS through the differential interface RS-485 | PILOT1-SYSREQ-1 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-15 | OBC shall be connected to other subsystems in shared CAN bus | PILOT1-SYSREQ-26 | On Board Computer Subsystem | - |
| PILOT1-OBCREQ-16 | The data rate of the satellite bus shall be 500 kbps. | PILOT1-SYSREQ-27 | On Board Computer Subsystem | - |

## 4. Open points

- **PILOT1-OBCREQ-04**: value still open (TBD or TBR).
- **PILOT1-OBCREQ-06**: value still open (TBD or TBR).
- **RID-09 Telemetry bus conflict** (Open, on PILOT1-OBCREQ-08): OBCREQ-08 sends telemetry to the TT&C over RS485, while TTCREQ-13 and SYSREQ-26 give the TT&C a CAN interface. The model follows the CAN definition. Proposed correction: OBC and Communications teams to agree on one bus for TT&C telemetry and update the other requirement.
