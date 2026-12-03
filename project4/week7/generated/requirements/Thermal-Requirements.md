# Requirements specification: Thermal discipline

Discipline lead: **Thermal discipline expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 3 | 11 | 5 | 9 | 7 | 1 |

## 1. Mission requirements

This discipline answers for no mission requirement.

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-11 | The satellite shall have a thermal subsystem with power consumption not more than 21 W with margin 5% | PILOT1-MREQ-1 | Thermal Control Subsystem | at most 21 W |
| PILOT1-SYSREQ-12 | The satellite shall have a thermal control system to maintain the required operational temperatures (TBD) for the satellite subsystems | PILOT1-MREQ-1 | Thermal Control Subsystem | - |
| PILOT1-SYSREQ-23 | The satellite shall have a thermal subsystem with mass not more than 7 kg with margin 5% | PILOT1-MREQ-2 | Thermal Control Subsystem | at most 7 kg |

## 3. Subsystem requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-THEQ-1 | The Reliability of Thermal subsystem shall be more than 0.997950372 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Thermal Control Subsystem | at least 0.997950372 |
| PILOT1-THEQ-2 | thermal subsystem Shall have power consumption not more than 21 W | PILOT1-SYSREQ-11 | Thermal Control Subsystem | at most 21 W |
| PILOT1-THEQ-3 | the thermal subsystem shall keep the ADCS subsystem within operating temprature (TBD) | PILOT1-SYSREQ-12 | Thermal Control Subsystem | - |
| PILOT1-THEQ-4 | the thermal subsystem shall keep the Power subsystem within operating temprature (TBD) | - | Thermal Control Subsystem | - |
| PILOT1-THEQ-5 | the thermal subsystem shall keep the OBC subsystem within operating temprature (TBD) | - | Thermal Control Subsystem | - |
| PILOT1-THEQ-6 | the thermal subsystem shall keep the Payload subsystem within operating temprature (TBD) | - | Thermal Control Subsystem | - |
| PILOT1-THEQ-7 | the thermal subsystem shall keep the TT&C subsystem within operating temprature (TBD) | - | Thermal Control Subsystem | - |
| PILOT1-THEQ-8 | the thermal subsystem shall keep the GNSS subsystem within operating temprature (TBD) | - | Thermal Control Subsystem | - |
| PILOT1-THEQ-9 | the thermal subsystem shall keep the DTS subsystem within operating temprature (TBD) | - | Thermal Control Subsystem | - |
| PILOT1-THEQ-10 | the thermal subsystem shall keep the Propulsion subsystem within operating temprature (TBD) | - | Thermal Control Subsystem | - |
| PILOT1-THEQ-11 | The thermal subsystem mass shall be less than 7Kg | PILOT1-SYSREQ-21 | Thermal Control Subsystem | at most 7 kg |

## 4. Open points

- **PILOT1-THEQ-4**: no parent requirement.
- **PILOT1-THEQ-5**: no parent requirement.
- **PILOT1-THEQ-6**: no parent requirement.
- **PILOT1-THEQ-7**: no parent requirement.
- **PILOT1-THEQ-8**: no parent requirement.
- **PILOT1-THEQ-9**: no parent requirement.
- **PILOT1-THEQ-10**: no parent requirement.
- **PILOT1-SYSREQ-12**: value still open (TBD or TBR).
- **PILOT1-THEQ-3**: value still open (TBD or TBR).
- **PILOT1-THEQ-4**: value still open (TBD or TBR).
- **PILOT1-THEQ-5**: value still open (TBD or TBR).
- **PILOT1-THEQ-6**: value still open (TBD or TBR).
- **PILOT1-THEQ-7**: value still open (TBD or TBR).
- **PILOT1-THEQ-8**: value still open (TBD or TBR).
- **PILOT1-THEQ-9**: value still open (TBD or TBR).
- **PILOT1-THEQ-10**: value still open (TBD or TBR).
- **RID-11 Thermal and mechanism traces** (Open, on PILOT1-THEQ-11): THEQ-11 (thermal mass) cites SYSREQ-21, the GNSS mass. The mechanism mass (the second MechEQ-1) cites SYSREQ-13, the total satellite mass, instead of the mechanisms allocation. Proposed correction: Trace THEQ-11 to SYSREQ-23 and the mechanism mass to SYSREQ-24.
