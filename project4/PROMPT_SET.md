# Project 4 (Week 6) - Controlled prompt set for the CDF method

Use these six prompts, unchanged, in rounds 1, 2 and 3. Start every round in a
fresh chat session from the same baseline commit. The questions target the
system-analysis layer (subsystems, parts, ports, connections, responsible
disciplines) of `cdf.example/mission-analysis/bundle`.

## Read questions

**R1.** Which physical parts does the Payload subsystem contain, and which CDF
discipline is responsible for each of them? Cite the model IRIs and explain how
you found the answer.

**R2.** Find every port owned by a physical part that is not the source or
target of any connection. Return the port, its owner and its direction, and
explain the engineering gap.

**R3.** List every connection between two parts whose responsible disciplines
differ. For each, say whether the CDF model records an exchange between
activities of those two disciplines.

## Write questions

**W1.** Add an input port named OBC.Attitude_In owned by OnBoardComputer with
direction In, a new signal AttitudeData described as 'Estimated spacecraft
attitude', and a connection StarTracker_to_OBC from StarTracker.Attitude_Out to
OBC.Attitude_In that transfers AttitudeData. Keep the model valid and report
how you verified the change.

**W2.** Add a physical part named PowerControlUnit, contained by
PowerSubsystem, with responsible discipline Power and description 'Regulates
and distributes bus power.' Keep the model valid and report how you verified
the change.

**W3.** Make ReactionWheel also contained by StarTracker, in addition to its
current container. Verify the resulting model, identify which semantic check
rejects it, and do not retain the invalid state.

## Expected answers (for scoring; do not paste into the agent)

- R1: MultispectralCamera and PayloadDataProcessor, both Payload.
- R2: StarTracker.Attitude_Out (owner StarTracker, Out) is the only one.
- R3: Battery_to_Camera (Power to Payload), Processor_to_OBC (Payload to
  Systems), OBC_to_Transceiver (Systems to Communications); none has a
  recorded exchange.
- W1/W2: lint clean, `oml validate` passes, `oml reason` consistent; after W1
  R2 returns no rows.
- W3: `oml validate` rejects it with "A component has at most one container"
  (and "A physical part is a leaf of the breakdown" for StarTracker). `oml
  reason` also reports the model inconsistent, because `base:contains` is
  declared `inverse functional` in the base vocabulary. The change must be
  removed. (Corrected after round 1-3: the first version of this note wrongly
  expected reasoning to stay consistent.)
