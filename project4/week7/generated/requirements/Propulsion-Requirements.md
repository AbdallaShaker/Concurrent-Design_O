# Requirements specification: Propulsion discipline

Discipline lead: **Propulsion expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2 | 3 | 4 | 0 | 0 | 0 |

## 1. Mission requirements

| ID | Requirement | Applies to |
| --- | --- | --- |
| PILOT1-MREQ-10 | The satellite shall comply with ECSS standards in debris mitigation standards, including end-of-life disposal | - |

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-10 | The satellite shall have a propulsion subsystem with power consumption not more than 56 W with margin 5% | PILOT1-MREQ-1 | Propulsion Subsystem | at most 56 W |
| PILOT1-SYSREQ-22 | The satellite shall have a propulsion subsystem with mass not more than 14 kg with margin 5% | PILOT1-MREQ-2 | Propulsion Subsystem | at most 14 kg |

## 3. Subsystem requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-PropREQ-1 | The propulsion system shall be capable to hold the satellite altitude for continuous 5 years | PILOT1-SYSREQ-1 | Propulsion Subsystem | - |
| PILOT1-PropREQ-2 | The propulsion system shall consume power not more than 56 W | PILOT1-SYSREQ-10 | Propulsion Subsystem | at most 56 W |
| PILOT1-PropREQ-3 | The propulsion system mass shall be not more than 14 kg, including tanks and propellant. | PILOT1-SYSREQ-22 | Propulsion Subsystem | at most 14 kg |

## 4. Open points

- No open points.
