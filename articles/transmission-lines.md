
# Introduction

Transmission lines are an important part of modern electronic systems. They become particularly relevant when signals operate at sufficiently high frequencies or travel through sufficiently long conductors.

At these frequencies, a simple connection between two points can no longer always be treated as an ideal wire.

## What is a transmission line?

A transmission line is a structure that guides electromagnetic energy from one point to another.

Common examples include:

- Coaxial cables
- Microstrip traces on PCBs
- Stripline structures
- Twin-lead cables

## Why do reflections occur?

When a travelling signal encounters an impedance discontinuity, a portion of the signal may be reflected back towards its source.

The reflection coefficient is given by:

$$
\Gamma = \frac{Z_L-Z_0}{Z_L+Z_0}
$$

Where:

- $Z_L$ is the load impedance.
- $Z_0$ is the characteristic impedance.

## A simple example

Consider a transmission line with a characteristic impedance of 50 ohms connected to a 100-ohm load.

The reflection coefficient is:

$$
\Gamma = \frac{100-50}{100+50} = \frac{1}{3}
$$

This means that one-third of the incident voltage wave is reflected at the load.

## Conclusion

Understanding transmission lines is essential when working with RF circuits, high-speed digital systems and PCB design.
