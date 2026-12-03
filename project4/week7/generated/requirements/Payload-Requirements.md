# Requirements specification: Payload discipline

Discipline lead: **Payload discipline expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | 14 | 16 | 5 | 0 | 1 | 4 |

## 1. Mission requirements

| ID | Requirement | Applies to |
| --- | --- | --- |
| PILOT1-MREQ-5 | The satellite shall capture RGB images for the Egyptian territory | - |
| PILOT1-MREQ-6 | The satellite images shall be used in agriculture applications | - |
| PILOT1-MREQ-8 | The satellite shall provide a payload image resolution with at least 2.5 meters | - |

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-3 | The satellite shall have a payload subsystem with power consumption not more than 105 W with margin 5% | PILOT1-MREQ-1 | Payload Subsystem | at most 105 W |
| PILOT1-SYSREQ-14 | The satellite shall have a payload subsystem with mass not more than 42 kg with margin 5% | PILOT1-MREQ-2 | Payload Subsystem | at most 42 kg |
| PILOT1-SYSREQ-35 | The satellite shall have an imaging preparation mode of not less than 600 sec | PILOT1-MREQ-4 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-SYSREQ-36 | The satellite shall capture RGB images for the Egyptian territory | PILOT1-MREQ-5 | Payload Subsystem | - |
| PILOT1-SYSREQ-37 | The satellite shall have an imaging duration of not less than 120 sec | PILOT1-MREQ-5 | Payload Subsystem | - |
| PILOT1-SYSREQ-39 | The satellite shall have a payload subsystem with RGB MTF not less than 0.15 | PILOT1-MREQ-6 | Payload Subsystem | - |
| PILOT1-SYSREQ-40 | The satellite shall have a payload subsystem with blue channel SNR RGB not less than 77 | PILOT1-MREQ-6 | Payload Subsystem | - |
| PILOT1-SYSREQ-41 | The satellite shall have a payload subsystem with green channel SNR RGB not less than 77 | PILOT1-MREQ-6 | Payload Subsystem | - |
| PILOT1-SYSREQ-42 | The satellite shall have a payload subsystem with red channel SNR RGB not less than 77 | PILOT1-MREQ-6 | Payload Subsystem | - |
| PILOT1-SYSREQ-43 | The satellite has a payload subsystem with radiometric resolution not less than 10 bits | PILOT1-MREQ-6 | Payload Subsystem | - |
| PILOT1-SYSREQ-45 | The satellite shall provide a payload image resolution with at least 2.5 meters | PILOT1-MREQ-8 | Payload Subsystem | - |
| PILOT1-SYSREQ-46 | The satellite shall provide a payload image with a swath width of 20 km | PILOT1-MREQ-8 | Payload Subsystem | - |
| PILOT1-SYSREQ-47 | The satellite shall have a payload subsystem with RS422 as control bus interface to receive commands from the OBC subsystem | PILOT1-MREQ-8 | Payload Subsystem | - |
| PILOT1-SYSREQ-48 | The satellite shall have a payload subsystem with LVDS as data bus interface to send images to the DTS subsystem | PILOT1-MREQ-8 | Payload Subsystem | - |

## 3. Subsystem requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-PAYREQ-1 | The payload mass shall be less than 42 Kg | PILOT1-SYSREQ-14 | Payload Subsystem | at most 42 kg |
| PILOT1-PAYREQ-2 | The payload volume shall be less than 42 U | PILOT1-SYSREQ-14 | Payload Subsystem | - |
| PILOT1-PAYREQ-3 | The payload power shall be less than ,105W in the standby mode | PILOT1-SYSREQ-3 | Payload Subsystem | at most 105 W |
| PILOT1-PAYREQ-4 | The payload power shall be less than , 0.3*105W = 34W , in the operation mode | PILOT1-SYSREQ-3 | Payload Subsystem | at most 34 W |
| PILOT1-PAYREQ-5 | The payload output image shall include three color bands, Red, Green, and Blue. | PILOT1-SYSREQ-35 | Payload Subsystem | - |
| PILOT1-PAYREQ-6 | The payload focal length and sensor pixel size shall reflect 2.5m in the earth surface, at the selected altitude | - | Payload Subsystem | - |
| PILOT1-PAYREQ-7 | The payload Field of view shall be enough to ensure 5 days revisit with +- 5 degree of roll angle , at the selected altitude | PILOT1-SYSREQ-31, PILOT1-SYSREQ-32 | Payload Subsystem | - |
| PILOT1-PAYREQ-8 | The payload volume shall operate properly for at least 5 years. | PILOT1-RELREQ-1 | Payload Subsystem | - |
| PILOT1-PAYREQ-9 | The payload memory size shall be enough to acquire size more than 100,000 Km2 / day ' i.e: Size = 100,000 / GSD 2.5 * pixel depth10 BITS = 2.5 Mbits/8 = 312.5 Kbytes | PILOT1-SYSREQ-33, PILOT1-SYSREQ-42 | Payload Subsystem | - |
| PILOT1-PAYREQ-10 | The payload shall be capable to work continuously for 120 sec | PILOT1-SYSREQ-36 | Payload Subsystem | - |
| PILOT1-PAYREQ-11 | The payload shall be capable to warm up and ready to capture image during 600 sec | PILOT1-SYSREQ-34 | Payload Subsystem | - |
| PILOT1-PAYREQ-12 | The payload Field of view shall be enough to reflect with 20km swath width in earth surface , at the selected altitude | PILOT1-SYSREQ-45 | Payload Subsystem | - |
| PILOT1-PAYREQ-13 | the payload sensor shall be resilient for at least 0.15 SNR | PILOT1-SYSREQ-38 | Payload Subsystem | - |
| PILOT1-PAYREQ-14 | The payload optical design and lenses shall be resilient to MTF more than 77 | PILOT1-SYSREQ-39, PILOT1-SYSREQ-40, PILOT1-SYSREQ-41 | Payload Subsystem | - |
| PILOT1-PAYREQ-15 | The payload subsystem with RS422 as control bus interface to receive commands from the OBC subsystem | PILOT1-SYSREQ-46 | Payload Subsystem | - |
| PILOT1-PAYREQ-16 | The payload subsystem with LVDS as data bus interface to send images to the DTS subsystem | PILOT1-SYSREQ-47 | Payload Subsystem | - |

## 4. Open points

- **PILOT1-PAYREQ-6**: parent written in the source does not exist.
- **RID-01 Payload traces shifted by one row** (Open, on PILOT1-PAYREQ-10, PILOT1-PAYREQ-11, PILOT1-PAYREQ-12, PILOT1-PAYREQ-15, PILOT1-PAYREQ-16, PILOT1-PAYREQ-5): Most Payload sheet traces point one system requirement too early: PAYREQ-5 (RGB bands) cites SYSREQ-35 (imaging preparation), PAYREQ-10 (120 s imaging) cites SYSREQ-36, PAYREQ-11 (600 s warm-up) cites SYSREQ-34, PAYREQ-12 (swath) cites SYSREQ-45, PAYREQ-15 (RS422) cites SYSREQ-46 and PAYREQ-16 (LVDS) cites SYSREQ-47. Proposed correction: Trace PAYREQ-5 to SYSREQ-36, PAYREQ-10 to SYSREQ-37, PAYREQ-11 to SYSREQ-35, PAYREQ-12 to SYSREQ-46, PAYREQ-15 to SYSREQ-47 and PAYREQ-16 to SYSREQ-48.
- **RID-02 Payload SNR and MTF values swapped** (Open, on PILOT1-PAYREQ-13, PILOT1-PAYREQ-14): PAYREQ-13 asks for an SNR of 0.15 and PAYREQ-14 for an MTF above 77. The system requirements ask for MTF of at least 0.15 (SYSREQ-39) and SNR of at least 77 per channel (SYSREQ-40 to 42). The two values are swapped, and both traces point at the wrong rows. Proposed correction: PAYREQ-13: SNR of at least 77 per channel, traced to SYSREQ-40, 41 and 42. PAYREQ-14: MTF of at least 0.15, traced to SYSREQ-39.
- **RID-03 Payload power modes** (Open, on PILOT1-PAYREQ-3, PILOT1-PAYREQ-4): PAYREQ-3 allows 105 W in standby and PAYREQ-4 34 W in operation. Standby normally draws less than operation, and 0.3 x 105 W is 31.5 W, not 34 W. Proposed correction: Payload team to confirm which mode gets 105 W and correct the arithmetic.
- **RID-04 Payload reliability and volume traces** (Open, on PILOT1-PAYREQ-2, PILOT1-PAYREQ-6, PILOT1-PAYREQ-8): PAYREQ-8 (payload lifetime) cites RELREQ-1, which is the ADCS reliability; PAYREQ-6 (focal length for 2.5 m) cites RELREQ-44, which does not exist; PAYREQ-2 (volume, 42 U) cites the mass requirement SYSREQ-14. Proposed correction: Trace PAYREQ-8 to RELREQ-8 and PAYREQ-6 to SYSREQ-45. Add a system volume requirement for PAYREQ-2 or mark it as a payload-level constraint.
