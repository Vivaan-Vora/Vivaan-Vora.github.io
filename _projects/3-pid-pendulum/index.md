---
layout: post
title: PID Inverted Pendulum Simulation
description: A PID balance controller for a nonlinear cart-pole system with 2 stability safeguards, tuned for overshoot and settling time, plus an interactive Pygame simulation and Matplotlib analysis.
skills:
- Python
- Control Systems
- PID Tuning
- NumPy
- Pygame
- Matplotlib
main-image: /cover.png
---

{% comment %}
TIP: add a GIF of the simulation and your step-response plots here
{% endcomment %}

## Overview
The inverted pendulum on a cart (cart-pole) is a classic unstable, nonlinear control problem. I built a simulation and a PID controller that keeps the pendulum upright.

## What I Built
- A **nonlinear cart-pole simulation** in Python with NumPy, visualized live in **Pygame**.
- A **PID balance controller** with **2 stability safeguards**.
- Tuning based on **overshoot and settling time**, with Matplotlib plots to analyze the response.
