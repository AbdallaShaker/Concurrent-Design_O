# Requirements specification: Orbit discipline

Discipline lead: **Orbit discipline expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | 6 | 5 | 0 | 0 | 1 | 1 |

## 1. Mission requirements

| ID | Requirement | Applies to |
| --- | --- | --- |
| PILOT1-MREQ-3 | The satellite shall operate in Sun-Synchronous Low Earth Orbit | - |
| PILOT1-MREQ-4 | The satellite revisit time shall be less than 5 days | - |
| PILOT1-MREQ-7 | The satellite shall provide images with illumination between 20 degrees and 80 degrees sun elevation angle | - |

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-31 | The satellite shall operate in Sun-Synchronous Low Earth Orbit | PILOT1-MREQ-3 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-SYSREQ-32 | The satellite shall have an orbit with altitude between 500 km and 600 km | PILOT1-MREQ-3 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-SYSREQ-33 | The satellite revisit time shall be less than 5 days | PILOT1-MREQ-4 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-SYSREQ-34 | The satellite daily coverage area shall be not less than 100,000 km² | PILOT1-MREQ-4 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-SYSREQ-38 | The satellite shall have an orbit with latitude between 20 degree and 35 degree | PILOT1-MREQ-5 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-SYSREQ-44 | The satellite shall provide images with illumination between 20 degrees and 80 degrees sun elevation angle | PILOT1-MREQ-7 | Egypt Agricultural Earth Observation Satellite | - |

## 3. Subsystem requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-MAREQ-1 | The satellite orbit shall be fixed for continuous 5 years | PILOT1-SYSREQ-1 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-MAREQ-2 | The satellite orbit shall ensure non repeated ground track | PILOT1-SYSREQ-32 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-MAREQ-3 | The satellite orbit shall ensure equally spaced ground track for 5 days, inside Egypt latitude boundaries | PILOT1-SYSREQ-37 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-MAREQ-4 | The satellite orbit Local time of ascending or descending nodded shall ensure illumination condition between 20 to 80 degree | PILOT1-SYSREQ-43 | Egypt Agricultural Earth Observation Satellite | - |
| PILOT1-MAREQ-5 | The satellite shall have an orbit with altitude between 500 km and 600 km | PILOT1-SYSREQ-31 | Egypt Agricultural Earth Observation Satellite | - |

## 4. Open points

- **PILOT1-MREQ-7**: identifier also used by another requirement.
- **RID-05 Mission analysis traces shifted** (Open, on PILOT1-MAREQ-2, PILOT1-MAREQ-3, PILOT1-MAREQ-4, PILOT1-MAREQ-5): MAREQ-2 (non-repeating ground track) cites SYSREQ-32 (altitude), MAREQ-3 (ground track inside Egypt's latitudes) cites SYSREQ-37 (imaging duration), MAREQ-4 (local time for 20 to 80 degree sun elevation) cites SYSREQ-43 (radiometric resolution) and MAREQ-5 (altitude) cites SYSREQ-31 (sun-synchronous orbit). Proposed correction: Trace MAREQ-2 to SYSREQ-33, MAREQ-3 to SYSREQ-38, MAREQ-4 to SYSREQ-44 and MAREQ-5 to SYSREQ-32.
