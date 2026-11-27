---
title: "PDMS Temperature Sensor: Calibration and Wearable Testing"
date: 2025-02-10 00:00:00 +0330
type: "Projects"
order: 8
# categories: [Projects]
# tags: [Projects]
image: /assets/images/TempSensorWristbandCover.jpg
description: "Calibration, signal conditioning, and wristband integration of a resistive PDMS sensor for skin-temperature monitoring"
area: Biomedical engineering
preview: /assets/images/previews/TempSensorWristbandCover.jpg
cover_image: /assets/images/TempSensorWristbandCover.jpg
cover_full: /assets/images/TempSensorWristbandCover.jpg
cover_alt: "Assembled PDMS temperature-sensing wristband prototype."
cover_caption: "The wearable temperature-sensing prototype."
---

<p>I built and tested a wristband that reads skin temperature using a flexible PDMS sensor. The work involved calibrating the sensor on a controlled heat source, reading its resistance through a signal-conditioning circuit, and fitting the electronics into a wearable enclosure.</p>

<h2 id="sensing-principle">How the sensor works</h2>
<p>The sensor is made from porous PDMS coated with multi-walled carbon nanotubes. The coating makes the structure conductive, and its resistance falls as it warms up. This gives us an electrical signal that can be calibrated against temperature. The porous material and its fabrication were part of the wider project; here, the focus is on measuring that response and using it in the wristband.</p>

<h2 id="calibration-setup">Calibrating the sensor</h2>
<p>I built the calibration setup around a temperature-controlled heated plate. By exposing the sensor to different temperatures and recording its resistance, I could establish the relationship needed to turn a resistance reading into a temperature estimate.</p>
<p>Resistance decreased approximately linearly over the range we tested. I fitted a calibration curve to these measurements and used it in the readout. This bench setup let me characterise the sensor before assembling the wristband, where contact with the skin and the surrounding conditions are harder to control.</p>

<h2 id="readout-electronics">Reading the sensor</h2>
<p>The sensor data is acquired, filtered, and amplified using circuits designed specifically for this system. Filtering reduces noise in the readings, while amplification makes the small changes in the sensor signal easier to measure. The readout acquires 100 samples per second and uses the calibration curve to convert the measurements into temperature.</p>
<figure><img src="{{ '/assets/images/TempSensorWristbandComponents2.JPG' | relative_url }}" data-full-src="{{ '/assets/images/TempSensorWristbandComponents2.JPG' | relative_url }}" alt="Open wristband enclosure showing the integrated readout electronics." loading="lazy"><figcaption>Components of the wristband measurement system.</figcaption></figure>

<h2 id="wristband-integration">Building the wristband</h2>
<p>I put the readout electronics into a 3D-printed enclosure and assembled the wristband so the sensor rests against the skin. The enclosure holds the electronics, while the strap keeps the sensing element in contact with the wrist.</p>
<p>LEDs indicate when the measured temperature crosses the selected high or low limits. This gives the wearer a simple indication without needing to read the raw sensor data.</p>
<figure><img src="{{ '/assets/images/TempSensorWristbandComponents1.JPG' | relative_url }}" data-full-src="{{ '/assets/images/TempSensorWristbandComponents1.JPG' | relative_url }}" alt="Assembled wristband showing the skin-contact sensor, electronics enclosure, push buttons and LED indicator." loading="lazy"><figcaption>Wristband hardware and component integration.</figcaption></figure>

<h2 id="testing-and-next-steps">Testing on the wrist</h2>
<p>After calibration, I tested the assembled device on the wrist to check the readout and temperature indicators together. The tests covered the controlled bench setup and a wearable demonstration, rather than a long-term study of everyday use.</p>
<p>There is still work to do on repeatability during movement and extended wear. Contact pressure, bending, sweat, and ambient conditions can affect the measurement, so these need to be tested separately from temperature. Longer tests against a calibrated reference would also help establish drift and response time. The wristband measures local skin temperature; it has not been validated as a clinical thermometer.</p>
<p>Our paper on this work is currently under review at <em>Scientific Reports</em>.</p>
