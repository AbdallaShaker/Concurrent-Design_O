# Requirements specification: Reliability discipline

Discipline lead: **Reliability expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 11 | 12 | 0 | 0 | 0 |

## 1. Mission requirements

| ID | Requirement | Applies to |
| --- | --- | --- |
| PILOT1-MREQ-1 | The satellite shall operate for at least 5 years without degradation in performance | - |

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-1 | The satellite shall operate for at least 5 years without degradation in performance with reliability 95% | PILOT1-MREQ-1 | Egypt Agricultural Earth Observation Satellite | at least 0.95 |

## 3. Subsystem requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-RELREQ-1 | The Reliability of ADCS subsystem shall be more than 0.992335529 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Attitude Determination and Control Subsystem (ADCS) | at least 0.992335529 |
| PILOT1-RELREQ-2 | The Reliability of DTS subsystem shall be more than 0.993863709 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Data Transmission Subsystem (DTS) | at least 0.993863709 |
| PILOT1-RELREQ-3 | The Reliability of satellite Mechanisms shall be more than 0.997950372 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Mechanisms | at least 0.997950372 |
| PILOT1-RELREQ-4 | The Reliability of GNSS_RX subsystem shall be more than 0.994373625 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | GNSS Receiver Subsystem | at least 0.994373625 |
| PILOT1-RELREQ-5 | The Reliability of OBC subsystem shall be more than 0.997950372 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | On Board Computer Subsystem | at least 0.997950372 |
| PILOT1-RELREQ-6 | The Reliability of Thermal subsystem shall be more than 0.997438621 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Thermal Control Subsystem | at least 0.997438621 |
| PILOT1-RELREQ-7 | The Reliability of Power subsystem shall be more than 0.993863709 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Electrical Power Subsystem | at least 0.993863709 |
| PILOT1-RELREQ-8 | The Reliability of Payload subsystem shall be more than 0.995904944 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Payload Subsystem | at least 0.995904944 |
| PILOT1-RELREQ-9 | The Reliability of Structure subsystem shall be more than 0.997950372 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Structure Subsystem | at least 0.997950372 |
| PILOT1-RELREQ-10 | The Reliability of Propulsion subsystem shall be more than 0.993354054 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | Propulsion Subsystem | at least 0.993354054 |
| PILOT1-RELREQ-11 | The Reliability of TT&C subsystem shall be more than 0.993863709 over the satellite's 5-year mission lifetime. | PILOT1-SYSREQ-1 | TT&C Subsystem | at least 0.993863709 |

## 4. Open points

- No open points.
