# Requirements specification: Communications discipline

Discipline lead: **Communications discipline expert**. This document is generated from the CDF model; edit the model, not this file.

| Mission | System | Subsystem | With a budget limit | Values still open | Trace problems | Review findings |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 21 | 65 | 16 | 14 | 6 | 5 |

## 1. Mission requirements

| ID | Requirement | Applies to |
| --- | --- | --- |
| PILOT1-MREQ-7 | The satellite shall support a TT&C communication subsystem for telemetry and telecommands in addition to a DTS for payload data downlink | - |

## 2. System requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-SYSREQ-6 | The satellite shall have a TT&C subsystem with power consumption not more than 28 W with margin 5% | PILOT1-MREQ-1 | TT&C Subsystem | at most 28 W |
| PILOT1-SYSREQ-7 | The satellite shall have a DTS subsystem with power consumption not more than 35 W with margin 5% | PILOT1-MREQ-1 | Data Transmission Subsystem (DTS) | at most 35 W |
| PILOT1-SYSREQ-9 | The satellite shall have an GNSS_RX subsystem with power consumption not more than 7 W with margin 5% | PILOT1-MREQ-1 | GNSS Receiver Subsystem | at most 7 W |
| PILOT1-SYSREQ-18 | The satellite shall have a TT&C subsystem with mass not more than 10 kg with margin 5% | PILOT1-MREQ-2 | TT&C Subsystem | at most 14 kg |
| PILOT1-SYSREQ-19 | The satellite shall have a DTS subsystem with mass not more than 21 kg with margin 5% | PILOT1-MREQ-2 | Data Transmission Subsystem (DTS) | at most 21 kg |
| PILOT1-SYSREQ-21 | The satellite shall have an GNSS_RX subsystem with mass not more than 7 kg with margin 5% | PILOT1-MREQ-2 | GNSS Receiver Subsystem | at most 7 kg |
| PILOT1-SYSREQ-49 | The satellite TT&C subsystem shall operate in the S-Band frequency range | PILOT1-MREQ-7 | TT&C Subsystem | - |
| PILOT1-SYSREQ-50 | The satellite DTS subsystem shall operate in the X-Band frequency range | PILOT1-MREQ-7 | Data Transmission Subsystem (DTS) | - |
| PILOT1-SYSREQ-51 | The satellite TT&C subsystem shall comply with the CCSDS TM/TC RF communication protocol | PILOT1-MREQ-7 | TT&C Subsystem | - |
| PILOT1-SYSREQ-52 | The satellite DTS subsystem shall comply with the CCSDS AOS RF communication protocol | PILOT1-MREQ-7 | Data Transmission Subsystem (DTS) | - |
| PILOT1-SYSREQ-53 | The satellite TT&C subsystem uplink bit error rate is less than 0.00001 | PILOT1-MREQ-7 | TT&C Subsystem | - |
| PILOT1-SYSREQ-54 | The satellite TT&C subsystem downlink bit error rate is less than 0.00001 | PILOT1-MREQ-7 | TT&C Subsystem | - |
| PILOT1-SYSREQ-55 | The satellite DTS subsystem downlink bit error rate is less than 0.0000001 | PILOT1-MREQ-7 | Data Transmission Subsystem (DTS) | - |
| PILOT1-SYSREQ-56 | The satellite velocity determination accuracy is less than 0.2 m/sec | PILOT1-MREQ-7 | GNSS Receiver Subsystem | - |
| PILOT1-SYSREQ-57 | The satellite time determination accuracy is less than 0.1 μs | PILOT1-MREQ-7 | GNSS Receiver Subsystem | - |
| PILOT1-SYSREQ-58 | The satellite ground location accuracy is less than 5 m | PILOT1-MREQ-7 | GNSS Receiver Subsystem | - |
| PILOT1-SYSREQ-59 | The satellite shall have a TT&C subsystem antenna with LHC polarization | PILOT1-MREQ-7 | S-band Antenna | - |
| PILOT1-SYSREQ-60 | The satellite shall have a DTS subsystem antenna with LHC polarization | PILOT1-MREQ-7 | X-band Antenna | - |
| PILOT1-SYSREQ-61 | The satellite shall have a GNSS_RX subsystem antenna with RHC polarization | PILOT1-MREQ-7 | GNSS Antenna | - |
| PILOT1-SYSREQ-62 | The satellite shall have a DTS subsystem with LVDS as data bus interface to receive images from the payload subsystem | PILOT1-MREQ-7 | Data Transmission Subsystem (DTS) | - |
| PILOT1-SYSREQ-69 | The satellite shall implement authentication and encryption algorithms for the uplink control channel | PILOT1-MREQ-11 | TT&C Subsystem | - |

## 3. Subsystem requirements

| ID | Requirement | Derived from | Applies to | Limit |
| --- | --- | --- | --- | --- |
| PILOT1-DTSREQ-1 | The DTS subsystem shall operate for a minimum of 5 years without degradation in performance with reliability 0.993863709 at least | PILOT1-RELREQ-2 | Data Transmission Subsystem (DTS) | at least 0.993863709 |
| PILOT1-DTSREQ-2 | The DTS subsystem shall transmit image data to the DRS. | PILOT1-SYSREQ-48 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-3 | The DTS subsystem shall receive image data from the PL subsystem. | PILOT1-SYSREQ-48 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-4 | The DTS subsystem shall receive image data from the PL subsystem via LVDS interface to be downloaded to the DRS | PILOT1-SYSREQ-48 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-5 | The DTS subsystem Downlink frequency band shall be within the X-band frequency range of 8025-8400 MHz. | PILOT1-SYSREQ-50 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-6 | The DTS subsystem shall have a transmitter with downlink data rate of 200 Mbps at least. | PILOT1-SYSREQ-50 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-7 | The DTS subsystem transmitted power shall be not less than 37 dBm | PILOT1-SYSREQ-50 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-8 | The DTS transmitter subsystem shall include an X-Band directive antenna with 10 dB gain at least to transmit the images data as well as telemetry data to the GDRS. | PILOT1-SYSREQ-50 | X-band Antenna | - |
| PILOT1-DTSREQ-9 | The DTS subsystem antenna's Field of View shall be not more than (TBD) degrees | PILOT1-SYSREQ-50 | X-band Antenna | - |
| PILOT1-DTSREQ-10 | The DTS subsystem shall have an RS422 control interface | PILOT1-SYSREQ-47 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-11 | The DTS subsystem shall communicate with the Ground Station using the CCSDS AOS RF communication protocol | PILOT1-SYSREQ-52 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-12 | The DTS subsystem shall have a transmitter with mass not more than 3.5 kg. | PILOT1-SYSREQ-19 | X-band Transmitter | at most 3.5 kg |
| PILOT1-DTSREQ-13 | The DTS subsystem volume shall be not more than 170 x 160 x 100 mm3 (TBR) | PILOT1-SYSREQ-19 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-14 | The DTS subsystem shall operate with an unregulated voltage in the range of 20:36 V (TBR) | PILOT1-SYSREQ-19 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-14 | The DTS antenna polarization is LHCP | PILOT1-SYSREQ-60 | X-band Antenna | - |
| PILOT1-DTSREQ-15 | The mass of the DTS subsystem antenna shall be not more than 1 kg (TBR) | PILOT1-SYSREQ-19 | X-band Antenna | at most 1 kg |
| PILOT1-DTSREQ-16 | The DTS subsystem antenna volume shall be not more than 120 x 120 x 20 mm3 (TBR) | PILOT1-SYSREQ-19 | X-band Antenna | - |
| PILOT1-DTSREQ-17 | The DTS subsystem shall have an operating temperature in the range from -20 °C to 80 °C | PILOT1-SYSREQ-12 | Data Transmission Subsystem (DTS) | - |
| PILOT1-DTSREQ-18 | The operating temperature of the DTS subsystem antenna shall be in the range from -40 °C to 100 °C | PILOT1-SYSREQ-12 | X-band Antenna | - |
| PILOT1-DTSREQ-19 | The DTS subsystem shall sustain at least 563300 Rad total ionizing dose for at least five years | - | Data Transmission Subsystem (DTS) | - |
| PILOT1-GNSSREQ-1 | The GNSS RX subsystem shall operate for a minimum of 5 years without degradation in performance with reliability 0.994373625 at least | PILOT1-RELREQ-4 | GNSS Receiver Subsystem | at least 0.994373625 |
| PILOT1-GNSSREQ-2 | The GNSS receiver subsystem shall receive signals from multiple GNSS constellations (like GPS, GLONASS, Galileo, BeiDou, etc.). | PILOT1-SYSREQ-9 | GNSS Receiver Subsystem | - |
| PILOT1-GNSSREQ-3 | The GNSS receiver subsystem shall operate within the L1 band frequency at 1575.42 MHz. | PILOT1-SYSREQ-9 | GNSS Receiver Subsystem | - |
| PILOT1-GNSSREQ-4 | The GNSS receiver subsystem shall include an L1 antenna to receive GNSS constellations' signals. | PILOT1-SYSREQ-9 | GNSS Antenna | - |
| PILOT1-GNSSREQ-5 | The GNSS receiver subsystem shall have a CAN control interface | PILOT1-SYSREQ-26 | GNSS Receiver Subsystem | - |
| PILOT1-GNSSREQ-6 | The GNSS_RX subsystem CAN control bus shall have a speed of 500 kbps | PILOT1-SYSREQ-27 | GNSS Receiver Subsystem | - |
| PILOT1-GNSSREQ-7 | The GNSS receiver subsystem shall provide location determination with accuracy less than 5 m. | PILOT1-SYSREQ-58 | GNSS Receiver Subsystem | - |
| PILOT1-GNSSREQ-8 | The GNSS receiver subsystem shall provide velocity determination with accuracy less than 0.2 m/s. | PILOT1-SYSREQ-56 | GNSS Receiver Subsystem | - |
| PILOT1-GNSSREQ-9 | The GNSS receiver subsystem shall provide time determination with accuracy less than 0.1 μs. | PILOT1-SYSREQ-62 | GNSS Receiver Subsystem | - |
| PILOT1-GNSSREQ-10 | The GNSS receiver subsystem shall have a mass not more than 2 kg with margin 5%. | PILOT1-SYSREQ-21 | GNSS Receiver Subsystem | at most 2 kg |
| PILOT1-GNSSREQ-11 | The GNSS RX subsystem volume shall be not more than 94 x 62 x 31 mm3 (TBR) | PILOT1-SYSREQ-21 | GNSS Receiver Subsystem | - |
| PILOT1-GNSSREQ-12 | The mass of the GNSS RX subsystem antenna shall be not more than 0.1 kg (TBR) | PILOT1-SYSREQ-21 | GNSS Antenna | at most 0.1 kg |
| PILOT1-GNSSREQ-13 | The GNSS RX subsystem antenna volume shall be not more than 5 X 5 X 0.2 cm3 (TBR) | PILOT1-SYSREQ-21 | GNSS Antenna | - |
| PILOT1-GNSSREQ-14 | The GNSS RX antenna polarization is RHCP | PILOT1-SYSREQ-61 | GNSS Antenna | - |
| PILOT1-GNSSREQ-15 | The GNSS Receiver subsystem shall have an operating temperature in the range from -20 °C to 80 °C | PILOT1-SYSREQ-12 | GNSS Receiver Subsystem | - |
| PILOT1-GNSSREQ-16 | The operating temperature of the GNSS RX subsystem antenna shall be in the range from -40 °C to 100 °C | PILOT1-SYSREQ-12 | GNSS Antenna | - |
| PILOT1-GNSSREQ-17 | The GNSS RX subsystem antenna's Field of View shall be not more than (TBD) degrees | PILOT1-SYSREQ-61 | GNSS Antenna | - |
| PILOT1-GNSSREQ-18 | The GNSS RX subsystem shall sustain at least 563300 Rad total ionizing dose for at least five years | - | GNSS Receiver Subsystem | - |
| PILOT1-TTCREQ-1 | The TT&C subsystem shall operate for a minimum of 5 years without degradation in performance with reliability 0.993863709 at least | PILOT1-RELREQ-11 | TT&C Subsystem | at least 0.993863709 |
| PILOT1-TTCREQ-2 | The TT&C subsystem shall transmit the telemetry to the GCS. | PILOT1-SYSREQ-49 | TT&C Subsystem | - |
| PILOT1-TTCREQ-3 | The TT&C subsystem shall have an S-Band downlink frequency band with range 2200-2290 MHz. | PILOT1-SYSREQ-49 | TT&C Subsystem | - |
| PILOT1-TTCREQ-4 | The TT&C subsystem shall have a transceiver with downlink data rate of 2 Mbps at least. | PILOT1-SYSREQ-49 | TT&C Subsystem | - |
| PILOT1-TTCREQ-5 | The transmitted power of the TT&C subsystem shall be not less than 37 dBm | PILOT1-SYSREQ-49 | TT&C Subsystem | - |
| PILOT1-TTCREQ-6 | The TT&C subsystem shall receive commands data from the Ground Control Station (GCS). | PILOT1-SYSREQ-49 | TT&C Subsystem | - |
| PILOT1-TTCREQ-7 | The TT&C subsystem shall have an S-Band uplink frequency band with range 2025-2110 MHz. | PILOT1-SYSREQ-49 | TT&C Subsystem | - |
| PILOT1-TTCREQ-8 | The TT&C subsystem shall have a transceiver with 5 Kbps at least. | PILOT1-SYSREQ-49 | TT&C Subsystem | - |
| PILOT1-TTCREQ-9 | The TT&C subsystem transmitted power shall be not less than 37 dBm | PILOT1-SYSREQ-49 | TT&C Subsystem | - |
| PILOT1-TTCREQ-10 | The TTC subsystem antenna's Field of View shall be not more than (TBD) degrees | PILOT1-SYSREQ-49 | S-band Antenna | - |
| PILOT1-TTCREQ-11 | The TT&C subsystem shall include an S-Band antenna with 4 dB gain at least to establish uplink and downlink channels with the GCS. | PILOT1-SYSREQ-49 | S-band Antenna | - |
| PILOT1-TTCREQ-12 | The TT&C antenna(s) pattern shall be equivalent to omni-directional antenna pattern | PILOT1-SYSREQ-49 | S-band Antenna | - |
| PILOT1-TTCREQ-13 | The TT&C subsystem shall have a CAN control interface | PILOT1-SYSREQ-26 | TT&C Subsystem | - |
| PILOT1-TTCREQ-14 | The TT&C subsystem CAN control bus shall have a speed of 500 kbps | PILOT1-SYSREQ-27 | TT&C Subsystem | - |
| PILOT1-TTCREQ-15 | The TT&C subsystem shall communicate with the Ground Station using the CCSDS TM/TC RF communication protocol | PILOT1-SYSREQ-51 | TT&C Subsystem | - |
| PILOT1-TTCREQ-16 | The TT&C transceiver subsystem shall include an S-Band antenna that satisfies the corresponding link budget to establish uplink and downlink channels with the GCS. | PILOT1-SYSREQ-27 | S-band Antenna | - |
| PILOT1-TTCREQ-17 | The TT&C subsystem mass shall be not more than 2 kg. | PILOT1-SYSREQ-18 | TT&C Subsystem | at most 2 kg |
| PILOT1-TTCREQ-18 | The TT&C subsystem volume shall be not more than 95 x 91 x 32 mm3 (TBR) | PILOT1-SYSREQ-18 | TT&C Subsystem | - |
| PILOT1-TTCREQ-19 | The TT&C subsystem shall operate with a voltage of 5 V (TBR) | PILOT1-SYSREQ-18 | TT&C Subsystem | - |
| PILOT1-TTCREQ-20 | The mass of the TT&C subsystem antenna shall be not more than 0.3 kg (TBR) | PILOT1-SYSREQ-18 | S-band Antenna | at most 0.3 kg |
| PILOT1-TTCREQ-21 | The TT&C subsystem antenna volume shall be not more than 14 cm diameter and 11 cm height (TBR) | PILOT1-SYSREQ-18 | S-band Antenna | - |
| PILOT1-TTCREQ-22 | The TT&C subsystem antenna polarization is LHCP | PILOT1-SYSREQ-59 | S-band Antenna | - |
| PILOT1-TTCREQ-23 | The TT&C subsystem shall have an operating temperature in the range from -20 °C to 80 °C | PILOT1-SYSREQ-12 | TT&C Subsystem | - |
| PILOT1-TTCREQ-24 | The operating temperature of the TT&C subsystem antenna shall be in the range from -40 °C to 100 °C | PILOT1-SYSREQ-12 | S-band Antenna | - |
| PILOT1-TTCREQ-25 | The TT&C subsystem shall provide authentication and confidentiality for the uplink channel between the GCS and the satellite. | PILOT1-SYSREQ-68 | TT&C Subsystem | - |
| PILOT1-TTCREQ-26 | The TT&C subsystem shall sustain at least 563300 Rad total ionizing dose for at least five years | - | TT&C Subsystem | - |
| PILOT1-TTCREQ-27 | The TT&C subsystem power consumption shall be less than 10 W | PILOT1-SYSREQ-6 | TT&C Subsystem | at most 10 W |

## 4. Open points

- **PILOT1-MREQ-7**: identifier also used by another requirement.
- **PILOT1-DTSREQ-14**: identifier also used by another requirement.
- **PILOT1-DTSREQ-14**: identifier also used by another requirement.
- **PILOT1-DTSREQ-19**: parent written in the source does not exist.
- **PILOT1-GNSSREQ-18**: parent written in the source does not exist.
- **PILOT1-TTCREQ-26**: parent written in the source does not exist.
- **PILOT1-DTSREQ-9**: value still open (TBD or TBR).
- **PILOT1-DTSREQ-13**: value still open (TBD or TBR).
- **PILOT1-DTSREQ-14**: value still open (TBD or TBR).
- **PILOT1-DTSREQ-15**: value still open (TBD or TBR).
- **PILOT1-DTSREQ-16**: value still open (TBD or TBR).
- **PILOT1-GNSSREQ-11**: value still open (TBD or TBR).
- **PILOT1-GNSSREQ-12**: value still open (TBD or TBR).
- **PILOT1-GNSSREQ-13**: value still open (TBD or TBR).
- **PILOT1-GNSSREQ-17**: value still open (TBD or TBR).
- **PILOT1-TTCREQ-10**: value still open (TBD or TBR).
- **PILOT1-TTCREQ-18**: value still open (TBD or TBR).
- **PILOT1-TTCREQ-19**: value still open (TBD or TBR).
- **PILOT1-TTCREQ-20**: value still open (TBD or TBR).
- **PILOT1-TTCREQ-21**: value still open (TBD or TBR).
- **RID-06 Communication traces** (Open, on PILOT1-GNSSREQ-9, PILOT1-TTCREQ-16): GNSSREQ-9 (time accuracy) cites SYSREQ-62, the DTS LVDS interface; TTCREQ-16 (S-band antenna) cites SYSREQ-27, the CAN bus speed; ADCSREQ-4 (600 s slew) cites SYSREQ-34, the coverage area. Proposed correction: Trace GNSSREQ-9 to SYSREQ-57, TTCREQ-16 to SYSREQ-49 and ADCSREQ-4 to SYSREQ-35.
- **RID-07 TT&C justification copied from another mission** (Open, on PILOT1-TTCREQ-2): The justification of TTCREQ-2 talks about downloading AIS packets to monitor ships. PILOT1 is an imaging mission and has no AIS payload. Proposed correction: Rewrite the justification: telemetry reflects the state of the satellite subsystems.
- **RID-08 TT&C transmit power stated twice** (Open, on PILOT1-TTCREQ-5, PILOT1-TTCREQ-9): TTCREQ-5 and TTCREQ-9 both require at least 37 dBm transmitted power. TTCREQ-9 sits in the uplink group, where a receiver sensitivity would be expected. Proposed correction: Replace TTCREQ-9 with the uplink receiver sensitivity from the link budget.
- **RID-09 Telemetry bus conflict** (Open, on PILOT1-TTCREQ-13): OBCREQ-08 sends telemetry to the TT&C over RS485, while TTCREQ-13 and SYSREQ-26 give the TT&C a CAN interface. The model follows the CAN definition. Proposed correction: OBC and Communications teams to agree on one bus for TT&C telemetry and update the other requirement.
- **RID-12 Space environment requirements missing** (Open, on PILOT1-DTSREQ-19, PILOT1-GNSSREQ-18, PILOT1-TTCREQ-26): TTCREQ-26, DTSREQ-19 and GNSSREQ-18 cite SPCREQ-17 for the 563300 rad dose, but the document has no space environment sheet. Proposed correction: Add the space environment requirements (from the Environment discipline) to the document.
