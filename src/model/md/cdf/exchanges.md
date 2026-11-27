---
ontology: https://cdf.example/mission-analysis/exchanges
---
# Engineering data exchanges

Record each hand-over of engineering data between two activities: who sends it, who receives it and what is being shared. These records are how the system dashboard knows that two disciplines with connected hardware are actually talking to each other.

```compose
template: https://cdf.example/method/exchanges
```

## Tips
- An exchange does not have to mean waiting. Use a prerequisite on the activity for that.
- If an activity needs data that nobody produces yet, record the need anyway. The dashboard flags it so the team can find a source.
