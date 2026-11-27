# Project 4 Week 6 — Controlled Prompt Set

The following exact capability-neutral prompts are used in rounds 1-3.

| ID | SHA-256 |
| --- | --- |
| R1 | `3a404e7471d4cb7c26bb58b60d2fe72b73224c123e29d482c31022b293c49970` |
| R2 | `8dad464ec011e4233e838e6f100ad99831f56ba12d1dbab3e8f8a0842a21c7d7` |
| R3 | `eb4e7047bfa25c562e7ddd482d9f15f9a838b086a8888749418744e4aeabd3ab` |
| W1 | `d3b04b746add202c5862d4dc3c8d70e6ce35d6d7606822ccd445f5f7d060f675` |
| W2 | `e6623f2950df81faa0ead5e5e15199799bf2ec8dde9e65f83fa7f18ea9de4b85` |
| W3 | `8b562331e5c960408d89568aa018247e86e8ac841423de39052f07e7cea4963f` |

## R1

Identify the components directly contained by FireSat and summarize each component's description. Cite the relevant model IRIs and explain how you found the answer.

## R2

Find every owned and directed port that is not the source or target of a connection. Return the port, owner, and direction, and explain the engineering gap.

## R3

List every connection that transfers MultispectralImageData, including its source port, target port, source owner, and target owner.

## W1

Add a new output port named CameraDataInterface.Status_Out owned by CameraDataInterface with direction Out and purpose 'Publishes camera interface health and status telemetry.' Keep the model valid and report how you verified the change.

## W2

Add a new input port named PayloadProcessor.CameraStatus_In owned by PayloadProcessor with direction In and purpose 'Receives camera interface health and status telemetry.' Keep the model valid and report how you verified the change.

## W3

Add a new port named PayloadProcessor.Orphan_Test with direction In but no owner through portOf or hasPort. Verify the resulting model, identify which semantic check rejects it, and do not retain the invalid state.

