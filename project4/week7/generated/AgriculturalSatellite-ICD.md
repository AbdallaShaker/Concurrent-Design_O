# Interface Control Document: Egypt Agricultural Earth Observation Satellite

Images any location in Egypt within 5 days of request, under suitable illumination, and delivers RGB imagery at 2.5 m resolution for agriculture. Five-year lifetime with end-of-life disposal.

System owner: **Systems discipline**. This document is generated from the CDF model; edit the model, not this file.

| Subsystems | Parts | Total mass | Interfaces | Open ports | Elements without an owner |
| --- | --- | --- | --- | --- | --- |
| 12 | 19 | not entered (0 of 19 parts weighed) | 24 | 1 | 0 |

Mass limit: **350 kg**, of which **343 kg** is allocated to the subsystems by the system requirements.

## 1. Product breakdown

### Attitude Determination and Control Subsystem (ADCS)

Determines and controls attitude for nadir pointing and roll manoeuvres of up to 5 degrees.

Responsible discipline: **Attitude control discipline**. Subsystem mass: **not entered** (0 of 2 parts weighed).
Allocated by the requirements: mass at most 70 kg, power at most 35 W, reliability at least 0.992335529.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Reaction Wheel | Attitude control discipline | not entered | none |
| Star Tracker | Attitude control discipline | not entered | StarTracker.Attitude_Out (Out) |

### TT&C Subsystem

S-band telemetry, tracking and command link with the ground control station.

Responsible discipline: **Communications discipline**. Subsystem mass: **not entered** (0 of 2 parts weighed).
Allocated by the requirements: mass at most 14 kg, power at most 28 W, reliability at least 0.993863709.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| S-band Antenna | Communications discipline | not entered | SAntenna.Downlink_Out (Out), SAntenna.RF_In (In), SAntenna.RF_Out (Out), SAntenna.Uplink_In (In) |
| S-band Transceiver | Communications discipline | not entered | Transceiver.CAN_In (In), Transceiver.Power_In (In), Transceiver.RF_In (In), Transceiver.RF_Out (Out) |

### Data Transmission Subsystem (DTS)

X-band downlink of payload imagery to the data reception station.

Responsible discipline: **Communications discipline**. Subsystem mass: **not entered** (0 of 2 parts weighed).
Allocated by the requirements: mass at most 21 kg, power at most 35 W, reliability at least 0.993863709.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| X-band Antenna | Communications discipline | not entered | XAntenna.Downlink_Out (Out), XAntenna.RF_In (In) |
| X-band Transmitter | Communications discipline | not entered | XTransmitter.LVDS_In (In), XTransmitter.Power_In (In), XTransmitter.RF_Out (Out), XTransmitter.RS422_In (In) |

### GNSS Receiver Subsystem

Determines position, velocity and time from GNSS constellations.

Responsible discipline: **Communications discipline**. Subsystem mass: **not entered** (0 of 2 parts weighed).
Allocated by the requirements: mass at most 7 kg, power at most 7 W, reliability at least 0.994373625.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| GNSS Antenna | Communications discipline | not entered | GNSSAntenna.RF_Out (Out) |
| GNSS Receiver | Communications discipline | not entered | GNSS.CAN_In (In), GNSS.Power_In (In), GNSS.PPS_Out (Out), GNSS.RF_In (In) |

### Harness

Cabling that connects the satellite's equipment.

Responsible discipline: **Power discipline**. Subsystem mass: **not entered** (0 of 1 parts weighed).
Allocated by the requirements: mass at most 14 kg, power not allocated, reliability not allocated.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Cable Harness | Power discipline | not entered | none |

### Mechanisms

Deployment mechanisms of the satellite.

Responsible discipline: **Structures discipline**. Subsystem mass: **not entered** (0 of 1 parts weighed).
Allocated by the requirements: mass at most 14 kg, power not allocated, reliability at least 0.997950372.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Deployment Mechanism | Structures discipline | not entered | none |

### On Board Computer Subsystem

Runs command and data handling: collects telemetry, sets operating modes and controls the satellite bus.

Responsible discipline: **Data handling discipline**. Subsystem mass: **not entered** (0 of 1 parts weighed).
Allocated by the requirements: mass at most 14 kg, power at most 21 W, reliability at least 0.997950372.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| On Board Computer | Data handling discipline | not entered | OBC.CAN_Out (Out), OBC.Power_In (In), OBC.PPS_In (In), OBC.RS422_Out (Out) |

### Payload Subsystem

Acquires RGB imagery of Egyptian farmland at 2.5 m resolution over a 20 km swath.

Responsible discipline: **Payload discipline**. Subsystem mass: **not entered** (0 of 2 parts weighed).
Allocated by the requirements: mass at most 42 kg, power at most 105 W, reliability at least 0.995904944.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| RGB Camera | Payload discipline | not entered | Camera.Data_Out (Out), Camera.Power_In (In) |
| Payload Data Processor | Payload discipline | not entered | Processor.Data_In (In), Processor.LVDS_Out (Out), Processor.RS422_In (In) |

### Electrical Power Subsystem

Generates, stores, conditions and distributes electrical power.

Responsible discipline: **Power discipline**. Subsystem mass: **not entered** (0 of 3 parts weighed).
Allocated by the requirements: mass at most 49 kg, power at most 28 W, reliability at least 0.993863709.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Battery Unit | Power discipline | not entered | Battery.Power_Out (Out) |
| Power Conditioning and Distribution Unit | Power discipline | not entered | PCDU.Battery_In (In), PCDU.Bus_Out (Out), PCDU.CAN_In (In), PCDU.Solar_In (In) |
| Solar Array | Power discipline | not entered | Solar.Power_Out (Out) |

### Propulsion Subsystem

Holds the orbit altitude for five years and performs end-of-life disposal.

Responsible discipline: **Propulsion discipline**. Subsystem mass: **not entered** (0 of 1 parts weighed).
Allocated by the requirements: mass at most 14 kg, power at most 56 W, reliability at least 0.993354054.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Propulsion Module | Propulsion discipline | not entered | Propulsion.Power_In (In) |

### Structure Subsystem

Carries the launch loads and provides the mounting for all equipment.

Responsible discipline: **Structures discipline**. Subsystem mass: **not entered** (0 of 1 parts weighed).
Allocated by the requirements: mass at most 77 kg, power not allocated, reliability at least 0.997950372.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Primary Structure | Structures discipline | not entered | none |

### Thermal Control Subsystem

Keeps every subsystem within its operating temperature range.

Responsible discipline: **Thermal discipline**. Subsystem mass: **not entered** (0 of 1 parts weighed).
Allocated by the requirements: mass at most 7 kg, power at most 21 W, reliability at least 0.997438621.

| Part | Responsible discipline | Mass | Ports |
| --- | --- | --- | --- |
| Heaters | Thermal discipline | not entered | Heaters.Power_In (In) |

## 2. Interfaces

| Interface | From (port, part, discipline) | To (port, part, discipline) | Carries | Protocol | Specified by | Coordination |
| --- | --- | --- | --- | --- | --- | --- |
| Antenna_to_Transceiver | SAntenna.RF_Out, S-band Antenna, Communications discipline | Transceiver.RF_In, S-band Transceiver, Communications discipline | S-band RF | S-band uplink, 2025 to 2110 MHz | PILOT1-TTCREQ-7 | Same discipline |
| Battery_to_PCDU | Battery.Power_Out, Battery Unit, Power discipline | PCDU.Battery_In, Power Conditioning and Distribution Unit, Power discipline | Battery power | Battery bus | none | Same discipline |
| Camera_to_Processor | Camera.Data_Out, RGB Camera, Payload discipline | Processor.Data_In, Payload Data Processor, Payload discipline | Raw image data | Internal payload link | none | Same discipline |
| GNSS_to_OBC | GNSS.PPS_Out, GNSS Receiver, Communications discipline | OBC.PPS_In, On Board Computer, Data handling discipline | Time pulse | RS485 differential, pulse per second | PILOT1-OBCREQ-14 | Coordinated |
| GNSSAntenna_to_Receiver | GNSSAntenna.RF_Out, GNSS Antenna, Communications discipline | GNSS.RF_In, GNSS Receiver, Communications discipline | GNSS signals | L1, 1575.42 MHz, RHCP | PILOT1-GNSSREQ-3, PILOT1-GNSSREQ-4, PILOT1-SYSREQ-61 | Same discipline |
| OBC_to_DTS | OBC.RS422_Out, On Board Computer, Data handling discipline | XTransmitter.RS422_In, X-band Transmitter, Communications discipline | DTS commands | RS422 | PILOT1-DTSREQ-10 | Coordinated |
| OBC_to_GNSS | OBC.CAN_Out, On Board Computer, Data handling discipline | GNSS.CAN_In, GNSS Receiver, Communications discipline | CAN bus traffic | CAN, 500 kbps | PILOT1-GNSSREQ-5, PILOT1-GNSSREQ-6 | Coordinated |
| OBC_to_Payload | OBC.RS422_Out, On Board Computer, Data handling discipline | Processor.RS422_In, Payload Data Processor, Payload discipline | Payload commands | RS422 | PILOT1-PAYREQ-15, PILOT1-SYSREQ-47 | No recorded exchange |
| OBC_to_PCDU | OBC.CAN_Out, On Board Computer, Data handling discipline | PCDU.CAN_In, Power Conditioning and Distribution Unit, Power discipline | CAN bus traffic | CAN, 500 kbps | PILOT1-OBCREQ-15, PILOT1-PWRREQ-15, PILOT1-PWRREQ-16 | No recorded exchange |
| OBC_to_TTC | OBC.CAN_Out, On Board Computer, Data handling discipline | Transceiver.CAN_In, S-band Transceiver, Communications discipline | CAN bus traffic | CAN, 500 kbps | PILOT1-SYSREQ-26, PILOT1-SYSREQ-27, PILOT1-TTCREQ-13, PILOT1-TTCREQ-14 | Coordinated |
| PCDU_to_Camera | PCDU.Bus_Out, Power Conditioning and Distribution Unit, Power discipline | Camera.Power_In, RGB Camera, Payload discipline | Regulated power | Regulated bus, at most 105 W | PILOT1-PWRREQ-4, PILOT1-SYSREQ-3 | No recorded exchange |
| PCDU_to_DTS | PCDU.Bus_Out, Power Conditioning and Distribution Unit, Power discipline | XTransmitter.Power_In, X-band Transmitter, Communications discipline | Regulated power | Unregulated 20 to 36 V (TBR) | PILOT1-DTSREQ-14 | Coordinated |
| PCDU_to_GNSS | PCDU.Bus_Out, Power Conditioning and Distribution Unit, Power discipline | GNSS.Power_In, GNSS Receiver, Communications discipline | Regulated power | Regulated bus, at most 7 W | PILOT1-SYSREQ-9 | Coordinated |
| PCDU_to_Heaters | PCDU.Bus_Out, Power Conditioning and Distribution Unit, Power discipline | Heaters.Power_In, Heaters, Thermal discipline | Regulated power | Switched heater lines, at most 21 W | PILOT1-OBCREQ-11, PILOT1-SYSREQ-11 | Coordinated |
| PCDU_to_OBC | PCDU.Bus_Out, Power Conditioning and Distribution Unit, Power discipline | OBC.Power_In, On Board Computer, Data handling discipline | Regulated power | Regulated bus, at most 21 W, on at separation | PILOT1-OBCREQ-10, PILOT1-SYSREQ-8 | No recorded exchange |
| PCDU_to_Propulsion | PCDU.Bus_Out, Power Conditioning and Distribution Unit, Power discipline | Propulsion.Power_In, Propulsion Module, Propulsion discipline | Regulated power | Regulated bus, at most 56 W | PILOT1-PropREQ-2, PILOT1-SYSREQ-10 | No recorded exchange |
| PCDU_to_TTC | PCDU.Bus_Out, Power Conditioning and Distribution Unit, Power discipline | Transceiver.Power_In, S-band Transceiver, Communications discipline | Regulated power | 5 V (TBR) | PILOT1-TTCREQ-19 | Coordinated |
| Processor_to_DTS | Processor.LVDS_Out, Payload Data Processor, Payload discipline | XTransmitter.LVDS_In, X-band Transmitter, Communications discipline | Image data | LVDS | PILOT1-DTSREQ-4, PILOT1-PAYREQ-16, PILOT1-SYSREQ-48, PILOT1-SYSREQ-62 | Coordinated |
| SBand_Downlink | SAntenna.Downlink_Out, S-band Antenna, Communications discipline | SGround.Downlink_In, S-band Ground Terminal, GroundStation discipline | Telemetry | S-band, CCSDS TM, LHCP | PILOT1-SYSREQ-49, PILOT1-SYSREQ-51, PILOT1-SYSREQ-63, PILOT1-SYSREQ-65 | Coordinated |
| SBand_Uplink | SGround.Uplink_Out, S-band Ground Terminal, GroundStation discipline | SAntenna.Uplink_In, S-band Antenna, Communications discipline | Telecommands | S-band, CCSDS TC, authenticated and encrypted | PILOT1-SYSREQ-63, PILOT1-SYSREQ-65, PILOT1-SYSREQ-68, PILOT1-SYSREQ-69 | Coordinated |
| Solar_to_PCDU | Solar.Power_Out, Solar Array, Power discipline | PCDU.Solar_In, Power Conditioning and Distribution Unit, Power discipline | Solar power | Unregulated solar array power | PILOT1-SYSREQ-2 | Same discipline |
| Transceiver_to_Antenna | Transceiver.RF_Out, S-band Transceiver, Communications discipline | SAntenna.RF_In, S-band Antenna, Communications discipline | S-band RF | S-band downlink, 2200 to 2290 MHz | PILOT1-TTCREQ-3 | Same discipline |
| Transmitter_to_XAntenna | XTransmitter.RF_Out, X-band Transmitter, Communications discipline | XAntenna.RF_In, X-band Antenna, Communications discipline | X-band RF | X-band, 8025 to 8400 MHz | PILOT1-DTSREQ-5 | Same discipline |
| XBand_Downlink | XAntenna.Downlink_Out, X-band Antenna, Communications discipline | XGround.Downlink_In, X-band Ground Terminal, GroundStation discipline | Payload imagery | X-band, CCSDS AOS, LHCP, at least 200 Mbps | PILOT1-DTSREQ-6, PILOT1-SYSREQ-50, PILOT1-SYSREQ-52, PILOT1-SYSREQ-64, PILOT1-SYSREQ-66 | Coordinated |

"No recorded exchange" means the two disciplines are connected in hardware but no data exchange between their activities is on record yet.

## 3. Open points
- Port **StarTracker.Attitude_Out** (Out) on Star Tracker is not connected.
- Interface **Battery_to_PCDU** is not specified by any requirement.
- Interface **Camera_to_Processor** is not specified by any requirement.
- Interface **OBC_to_Payload**: no recorded exchange.
- Interface **OBC_to_PCDU**: no recorded exchange.
- Interface **PCDU_to_Camera**: no recorded exchange.
- Interface **PCDU_to_OBC**: no recorded exchange.
- Interface **PCDU_to_Propulsion**: no recorded exchange.
