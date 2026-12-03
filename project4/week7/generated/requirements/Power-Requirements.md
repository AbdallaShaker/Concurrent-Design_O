# Requirements specification: Power discipline

Discipline lead: **Power discipline expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 4 | 17 | 16 | 0 | 1 | 0 |

## 1. Mission requirements

This discipline answers for no mission requirement.

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-2 | The satellite shall have a solar power generation system with an average daily power generation of 350 W with margin 5% | PILOT1-MREQ-1 | Egypt Agricultural Earth Observation Satellite | at least 350 W |
| PILOT1-SYSREQ-5 | The satellite shall have a power subsystem with power consumption not more than 28 W with margin 5% | PILOT1-MREQ-1 | Electrical Power Subsystem | at most 28 W |
| PILOT1-SYSREQ-17 | The satellite shall have a power subsystem with mass not more than 49 kg with margin 5% | PILOT1-MREQ-2 | Electrical Power Subsystem | at most 49 kg |
| PILOT1-SYSREQ-25 | The satellite shall have a harness with mass not more than 14 kg with margin 5% | PILOT1-MREQ-2 | Harness | at most 14 kg |

## 3. Subsystem requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-PWRREQ-1 | The power budget calculations and compnent capacity shall be based on the state of the power elements by the end of the 5 years | PILOT1-SYSREQ-1 | Electrical Power Subsystem | - |
| PILOT1-PWRREQ-2 | The Power power subsystem shall maintain all required funcationality throughout 5-year missionlifetime | - | Electrical Power Subsystem | - |
| PILOT1-PWRREQ-3 | The solar panels shall be able to supply the satellite by at least 350W by the end of the 5 years | PILOT1-SYSREQ-2 | Egypt Agricultural Earth Observation Satellite | at least 350 W |
| PILOT1-PWRREQ-4 | The power subsystem shall be able to supply the payload subsystem with 105 W with margin 5% | PILOT1-SYSREQ-3 | Payload Subsystem | at most 105 W |
| PILOT1-PWRREQ-5 | The power subsystem shall be able to supply the ADCS subsystem with 35 W with margin 5% | PILOT1-SYSREQ-4 | Attitude Determination and Control Subsystem (ADCS) | at most 35 W |
| PILOT1-PWRREQ-6 | The power subsystem consumption shall be less than 28W with margin 5% | PILOT1-SYSREQ-5 | Electrical Power Subsystem | at most 28 W |
| PILOT1-PWRREQ-7 | The power subsystem shall be able to supply the TT&C subsystem with 28 W with margin 5% | PILOT1-SYSREQ-6 | TT&C Subsystem | at most 28 W |
| PILOT1-PWRREQ-8 | The power subsystem shall be able to supply the DTS subsystem with 35 W with margin 5% | PILOT1-SYSREQ-7 | Data Transmission Subsystem (DTS) | at most 35 W |
| PILOT1-PWRREQ-9 | The power subsystem shall be able to supply the OBC subsystem with 21 W with margin 5% | PILOT1-SYSREQ-8 | On Board Computer Subsystem | at most 21 W |
| PILOT1-PWRREQ-10 | The power subsystem shall be able to supply the GNSS_RX subsystem with 7 W with margin 5% | PILOT1-SYSREQ-9 | GNSS Receiver Subsystem | at most 7 W |
| PILOT1-PWRREQ-11 | The power subsystem shall be able to supply the propulsion subsystem with 56 W with margin 5% | PILOT1-SYSREQ-10 | Propulsion Subsystem | at most 56 W |
| PILOT1-PWRREQ-12 | The power subsystem shall be able to supply the thermal subsystem with 21 W with margin 5% | PILOT1-SYSREQ-11 | Thermal Control Subsystem | at most 21 W |
| PILOT1-PWRREQ-13 | The power subsystem mass shall be less than 49Kg with margin 5% | PILOT1-SYSREQ-17 | Electrical Power Subsystem | at most 49 kg |
| PILOT1-PWRREQ-14 | The harness weight shall be less than 14 kg with margin 5% | PILOT1-SYSREQ-25 | Harness | at most 14 kg |
| PILOT1-PWRREQ-15 | The satellite power sub system shall be contrallable via CAN bus interface | PILOT1-SYSREQ-26 | Electrical Power Subsystem | - |
| PILOT1-PWRREQ-16 | The satellite power sub system shall be contrallable through CAN bus operating at 500kbps | PILOT1-SYSREQ-27 | Electrical Power Subsystem | - |
| PILOT1-PWRREQ-17 | The power subsystem shall provide sufficient power for all mission phases in the spcific sun-sunchronous LOW EARTH ORBIT | PILOT1-SYSREQ-31 | Electrical Power Subsystem | - |

## 4. Open points

- **PILOT1-PWRREQ-2**: no parent requirement.
