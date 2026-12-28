# AI Capacity Planner — local demand projection

A fictional browser-local five-year projection of VM count, storage TB and bandwidth Gbit/s. The entered annual growth rate is compounded from the original values for VMs, multiplied by 1.2 for storage and 0.8 for bandwidth. Values are rounded to nearest whole units for display only; year zero is today. It does not ingest telemetry, estimate confidence intervals, optimize commitments, export FinOps data, calculate utilization or authorize purchases. Use unrounded demand, real capacity limits, headroom, and procurement increments independently.

## Native calculators and separate illustrative cloud cost estimates

- English: https://ziontechgroup.com/ai-capacity-planner/ · https://ziontechgroup.com/cloud-cost-estimator/#estimator-title
- Português: https://ziontechgroup.com/ai-capacity-planner/pt/ · https://ziontechgroup.com/cloud-cost-estimator/index-pt-br.html#estimator-title
- Español: https://ziontechgroup.com/ai-capacity-planner/es/ · https://ziontechgroup.com/cloud-cost-estimator/index-es.html#estimator-title
- Français: https://ziontechgroup.com/ai-capacity-planner/fr/ · https://ziontechgroup.com/cloud-cost-estimator/index-fr.html#estimator-title
- Deutsch: https://ziontechgroup.com/ai-capacity-planner/de/ · https://ziontechgroup.com/cloud-cost-estimator/index-de.html#estimator-title

Cost estimation has independent vCPU/RAM/hours/region inputs; VM count is not vCPU count. No values are transferred.

## Offline regression

`node --test tests/capacity-contract.cjs`

Local fixture QA, not independent review or production sizing.

- Zion Tech Group: https://ziontechgroup.com/ · Free Discovery: https://ziontechgroup.com/discovery/
- Source: https://github.com/Zion-support/ai-capacity-planner
