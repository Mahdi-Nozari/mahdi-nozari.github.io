---
title: "Control of a Robotic Finger with TCP Actuators"
date: 2025-02-10 00:00:00 +0330
type: "Projects"
order: 3
# categories: [Projects]
# tags: [Projects]
image: /assets/images/FingerDrawing.JPG
description: "Modelling and angle control of a tendon-driven finger using opposing twisted and coiled polymer actuators"
area: Soft robotics
preview: /assets/images/previews/TCPSetup.webp
preview_fit: contain
cover_full: /assets/images/TCPSetup.PNG
cover_alt: "Finger test rig with two TCP actuators, tendons, and a joint-angle potentiometer."
cover_caption: "The antagonistic actuator pair connected to the finger test rig."
---

<p>I built and tested a finger mechanism driven by two twisted and coiled polymer (TCP) actuators, using the index finger of the Surena-V hand as the mechanical platform. The aim was to control flexion and extension with opposing artificial muscles, using joint-angle feedback to decide which actuator to drive.</p>

<h2 id="finger-mechanism">Two actuators for opposing motion</h2>
<p>TCP actuators are coiled polymer threads that contract when heated. In this setup, current passes through conductive threads to produce heat directly. Each actuator can pull in one direction, so I used an antagonistic pair: one pulls the finger into flexion, while the other pulls it back toward extension.</p>
<p>The finger has two joints coupled by a four-bar linkage, giving it one degree of freedom. Tendons connect the actuators to the driven link, with pulleys keeping the setup compact. The actuators are installed under tension, and the tendon routing keeps the pulling direction close to perpendicular to the link for an effective moment arm.</p>
<figure><img src="{{ '/assets/images/tcp-finger/FingerDrawing.png' | relative_url }}" data-full-src="{{ '/assets/images/tcp-finger/FingerDrawing.png' | relative_url }}" alt="Four-bar finger linkage with opposing tendon forces and the driven joint angle marked." loading="lazy"><figcaption>The linked finger mechanism and opposing tendon forces.</figcaption></figure>

<h2 id="actuator-modelling">Modelling the actuator response</h2>
<p>Before controlling the finger, I characterised the actuators using a load cell. I recorded the force produced in response to electrical input and fitted a first-order model relating applied voltage to force. This gave me a practical model for controller design without having to describe every part of the coupled thermal and mechanical behaviour.</p>
<p>I combined that response with a model of the finger mechanism and tested a proportional-derivative (PD) controller in simulation. The input was limited to the available 0-12 V range so the simulated commands stayed within the hardware's operating limits.</p>

<figure><img src="{{ '/assets/images/tcp-finger/ActuatorIdentification.png' | relative_url }}" data-full-src="{{ '/assets/images/tcp-finger/ActuatorIdentification.png' | relative_url }}" alt="Actuator identification rig with nylon thread, load cell, and control electronics." loading="lazy"><figcaption>The load-cell setup used to identify the actuator response.</figcaption></figure>

<h2 id="feedback-control">Closing the loop on the finger</h2>
<p>A miniature potentiometer measures the driven joint angle. The controller compares this reading with the target angle, selects an actuator according to the direction of the error, and adjusts its input. The opposing actuator allows the controller to correct motion in both directions without a return spring or an active cooling system.</p>
<p>I implemented the digital controller on a microcontroller with a 0.1-second sample time. Current-control circuits limit heating to protect the conductive coating and keep the actuators within their operating conditions. I also checked the temperature of a standalone actuator using a thermal camera.</p>

<figure><img src="{{ '/assets/images/tcp-finger/ControlLoop.png' | relative_url }}" data-full-src="{{ '/assets/images/tcp-finger/ControlLoop.png' | relative_url }}" alt="Angle feedback loop showing reference comparison, actuator selection, two PD controllers, TCP actuators and the finger mechanism." loading="lazy"><figcaption>Joint-angle control with actuator selection and feedback.</figcaption></figure>

<h2 id="experimental-results">Comparing simulation and experiment</h2>
<p>The bench test followed the same angle reference as the simulation. The finger reached the target, but its response was slower and had more overshoot than the model predicted. The measured response then settled close to the reference without a sustained offset in the reported test.</p>
<figure><img src="{{ '/assets/images/tcp-finger/FirstJointExp.png' | relative_url }}" data-full-src="{{ '/assets/images/tcp-finger/FirstJointExp.png' | relative_url }}" alt="Joint angle versus time comparing simulation in blue, experiment in red, and the reference angle in grey." loading="lazy"><figcaption>Measured and simulated joint-angle responses to the same reference.</figcaption></figure>
<p>Actuator behaviour changed with use, which reduced the accuracy of the original model and made the physical system less responsive. The antagonistic arrangement still allowed angle correction with a PD controller, but thermal response and changes in actuator properties remain practical limits. Joint stiffness could also be adjusted by driving both actuators together; experimentally evaluating that capability was outside this study.</p>
