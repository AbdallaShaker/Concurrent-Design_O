# Requirements specification: Structures discipline

Discipline lead: **Structures discipline expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 2 | 18 | 17 | 3 | 4 | 2 |

## 1. Mission requirements

This discipline answers for no mission requirement.

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-15 | The satellite structure mass shall be not more than 77 kg with margin 5% | PILOT1-MREQ-2 | Structure Subsystem | at most 77 kg |
| PILOT1-SYSREQ-24 | The satellite shall have mechanisms with mass not more than 14 kg with margin 5% | PILOT1-MREQ-2 | Mechanisms | at most 14 kg |

## 3. Subsystem requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-MechEQ-1 | The Reliability of satellite Mechanisms shall be more than 0.997950372 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Mechanisms | at least 0.997950372 |
| PILOT1-MechEQ-1 | the mechanism subsystem mass shall be no more than 9.5 kg (TBR) | PILOT1-SYSREQ-13 | Mechanisms | at most 9.5 kg |
| PILOT1-MechEQ-2 | the mechanism subsystem shall be fully deployed with 10 sec (TBR) | - | Mechanisms | - |
| PILOT1-STREQ-1 | The Reliability of Structure subsystem shall be more than 0.997950372 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Structure Subsystem | at least 0.997950372 |
| PILOT1-STREQ-2 | The satellite shall have a payload subsystem with mass not more than 42 kg | PILOT1-SYSREQ-14 | Payload Subsystem | at most 42 kg |
| PILOT1-STREQ-3 | The structure subsystem mass shall be less than or equal 70 Kg | PILOT1-SYSREQ-15 | Structure Subsystem | at most 70 kg |
| PILOT1-STREQ-4 | The satellite shall have an ADCS subsystem with mass not more than 70 kg | PILOT1-SYSREQ-16 | Attitude Determination and Control Subsystem (ADCS) | at most 70 kg |
| PILOT1-STREQ-5 | The satellite shall have a power subsystem with mass not more than 49 kg | PILOT1-SYSREQ-17 | Electrical Power Subsystem | at most 49 kg |
| PILOT1-STREQ-6 | The satellite shall have a TT&C subsystem with mass not more than 14 kg | PILOT1-SYSREQ-18 | TT&C Subsystem | at most 14 kg |
| PILOT1-STREQ-7 | The satellite shall have a TT&C subsystem with mass not more than 14 kg | PILOT1-SYSREQ-19 | TT&C Subsystem | at most 14 kg |
| PILOT1-STREQ-8 | The satellite shall have an OBC subsystem with mass not more than 14 kg | PILOT1-SYSREQ-20 | On Board Computer Subsystem | at most 14 kg |
| PILOT1-STREQ-9 | The satellite shall have an GNSS_RX subsystem with mass not more than 7 kg | PILOT1-SYSREQ-21 | GNSS Receiver Subsystem | at most 7 kg |
| PILOT1-STREQ-10 | The satellite shall have a propulsion subsystem with mass not more than 14 kg | PILOT1-SYSREQ-22 | Propulsion Subsystem | at most 14 kg |
| PILOT1-STREQ-11 | The satellite shall have a thermal subsystem with mass not more than 7 kg | PILOT1-SYSREQ-23 | Thermal Control Subsystem | at most 7 kg |
| PILOT1-STREQ-12 | The satellite shall have mechanisms with mass not more than 14 kg | PILOT1-SYSREQ-24 | Mechanisms | at most 14 kg |
| PILOT1-STREQ-13 | The satellite shall have a harness with mass not more than 14 kg | PILOT1-SYSREQ-25 | Harness | at most 14 kg |
| PILOT1-STREQ-14 | the satellite strcture shall withstand the lancher load with factor of safety 1.25 | PILOT1-SYSREQ-69 | Structure Subsystem | - |
| PILOT1-STREQ-15 | the satellite strcture shall avoid the lancher resonance (TBD) | - | Structure Subsystem | - |

## 4. Open points

- **PILOT1-MechEQ-1**: identifier also used by another requirement.
- **PILOT1-MechEQ-1**: identifier also used by another requirement.
- **PILOT1-MechEQ-2**: no parent requirement.
- **PILOT1-STREQ-15**: no parent requirement.
- **PILOT1-MechEQ-1**: value still open (TBD or TBR).
- **PILOT1-MechEQ-2**: value still open (TBD or TBR).
- **PILOT1-STREQ-15**: value still open (TBD or TBR).
- **RID-10 Structure sheet restates the wrong subsystem** (Open, on PILOT1-STREQ-14, PILOT1-STREQ-7): STREQ-7 repeats the TT&C mass (14 kg) but cites SYSREQ-19, which is the DTS mass of 21 kg. STREQ-14 (launcher loads, factor of safety 1.25) cites SYSREQ-69, the uplink encryption requirement. Proposed correction: STREQ-7: DTS mass of at most 21 kg. STREQ-14: add a system requirement for launcher compatibility and trace to it.
- **RID-11 Thermal and mechanism traces** (Open, on PILOT1-MechEQ-1): THEQ-11 (thermal mass) cites SYSREQ-21, the GNSS mass. The mechanism mass (the second MechEQ-1) cites SYSREQ-13, the total satellite mass, instead of the mechanisms allocation. Proposed correction: Trace THEQ-11 to SYSREQ-23 and the mechanism mass to SYSREQ-24.
