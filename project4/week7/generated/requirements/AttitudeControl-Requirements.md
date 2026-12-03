# Requirements specification: Attitude control discipline

Discipline lead: **Attitude control expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 2 | 4 | 4 | 0 | 0 | 2 |

## 1. Mission requirements

This discipline answers for no mission requirement.

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-4 | The satellite shall have an ADCS subsystem with power consumption not more than 35 W with margin 5% | PILOT1-MREQ-1 | Attitude Determination and Control Subsystem (ADCS) | at most 35 W |
| PILOT1-SYSREQ-16 | The satellite shall have an ADCS subsystem with mass not more than 70 kg with margin 5% | PILOT1-MREQ-2 | Attitude Determination and Control Subsystem (ADCS) | at most 70 kg |

## 3. Subsystem requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-ADCSREQ-1 | The ADCS Subsystem shall be operate funcationally for at least continous 5 years | PILOT1-SYSREQ-1 | Attitude Determination and Control Subsystem (ADCS) | - |
| PILOT1-ADCSREQ-2 | The ADCS subsystem shall operate with power consumption not more than 35 W | PILOT1-SYSREQ-4 | Attitude Determination and Control Subsystem (ADCS) | at most 35 W |
| PILOT1-ADCSREQ-3 | The ADCS subsystem shall has mas not more than 70Kg. | PILOT1-SYSREQ-16 | Attitude Determination and Control Subsystem (ADCS) | at most 70 kg |
| PILOT1-ADCSREQ-4 | The ADCS subsystem shall has slew rate enough hop between different operatio modes within resonable time (600 second) . | PILOT1-SYSREQ-34 | Attitude Determination and Control Subsystem (ADCS) | - |

## 4. Open points

- **RID-06 Communication traces** (Open, on PILOT1-ADCSREQ-4): GNSSREQ-9 (time accuracy) cites SYSREQ-62, the DTS LVDS interface; TTCREQ-16 (S-band antenna) cites SYSREQ-27, the CAN bus speed; ADCSREQ-4 (600 s slew) cites SYSREQ-34, the coverage area. Proposed correction: Trace GNSSREQ-9 to SYSREQ-57, TTCREQ-16 to SYSREQ-49 and ADCSREQ-4 to SYSREQ-35.
- **RID-13 No data interface for the ADCS** (Open, on AOCSSubsystem): No requirement defines how the ADCS exchanges data with the OBC, although every other subsystem has a bus requirement. The star tracker output is therefore not connected in the model. Proposed correction: Add an ADCS interface requirement (CAN at 500 kbps, like the other subsystems, unless the ADCS team needs more).
