# Interface Control Document: Ground Segment

Ground stations that command the satellite and receive its telemetry and payload data.

System owner: **GroundStation discipline**. This document is generated from the CDF model; edit the model, not this file.

| Subsystems | Parts | Total mass | Interfaces | Open ports | Elements without an owner |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | not entered (0 of 2 parts weighed) | 3 | 0 | 0 |

## 1. Product breakdown

### Ground Control and Data Reception Station

S-band control channel and X-band data reception channel (PILOT1-SYSREQ-63 to 66).

Responsible discipline: **GroundStation discipline**. Subsystem mass: **not entered** (0 of 2 parts weighed).

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| S-band Ground Terminal | GroundStation discipline | not entered | SGround.Downlink_In (In), SGround.Uplink_Out (Out) |
| X-band Ground Terminal | GroundStation discipline | not entered | XGround.Downlink_In (In) |

## 2. Interfaces

| Interface | From (port, part, discipline) | To (port, part, discipline) | Carries | Protocol | Specified by | Coordination |
| --- | --- | --- | --- | --- | --- | --- |
| SBand_Downlink | SAntenna.Downlink_Out, S-band Antenna, Communications discipline | SGround.Downlink_In, S-band Ground Terminal, GroundStation discipline | Telemetry | S-band, CCSDS TM, LHCP | PILOT1-SYSREQ-49, PILOT1-SYSREQ-51, PILOT1-SYSREQ-63, PILOT1-SYSREQ-65 | Coordinated |
| SBand_Uplink | SGround.Uplink_Out, S-band Ground Terminal, GroundStation discipline | SAntenna.Uplink_In, S-band Antenna, Communications discipline | Telecommands | S-band, CCSDS TC, authenticated and encrypted | PILOT1-SYSREQ-63, PILOT1-SYSREQ-65, PILOT1-SYSREQ-68, PILOT1-SYSREQ-69 | Coordinated |
| XBand_Downlink | XAntenna.Downlink_Out, X-band Antenna, Communications discipline | XGround.Downlink_In, X-band Ground Terminal, GroundStation discipline | Payload imagery | X-band, CCSDS AOS, LHCP, at least 200 Mbps | PILOT1-DTSREQ-6, PILOT1-SYSREQ-50, PILOT1-SYSREQ-52, PILOT1-SYSREQ-64, PILOT1-SYSREQ-66 | Coordinated |

"No recorded exchange" means the two disciplines are connected in hardware but no data exchange between their activities is on record yet.

## 3. Open points
- No open ports and no unowned elements.
