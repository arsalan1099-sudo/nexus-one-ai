# NEXUS ONE — independent model architecture proposal

Goal: operate without mandatory hosted inference, then measure against comparable hosted models. No superiority claim or model training is implied.

## Staged design
1. Preserve the existing authenticated Express API. Separate chat inference behind a provider interface; a configured, operator-owned open-weight inference service is the first alternative to Pollinations. Use explicit deployment configuration, no user-selected destinations or silent cloud fallback. Select model weights based on license, task quality and available hardware.
2. Add a bounded task splitter for research, arithmetic, document analysis and software assistance. Use typed task inputs, dependency ordering, fixed resource budgets, cancellation, and explicit uncertainty. No arbitrary shell execution or unapproved external actions.
3. Add evidence-grounded retrieval and user-scoped, opt-in memory with retention controls, isolation and deletion. Local-first is the default target; do not send private context to external providers without user authorization.
4. Add verification: deterministic checks where possible, source provenance, and independent model review where justified. Review is not proof of correctness.
5. Require separate owner/admin/user permissions, privileged MFA, durable audit events and budget controls before exposing sensitive capabilities. Changes to policies or deployments require operator review.

## Evaluation
Run the small public offline scoring smoke suite:
```sh
node scripts/independent-eval.mjs --self-test
node scripts/independent-eval.mjs --prompts
node scripts/independent-eval.mjs responses.json
```
Collect one response per prompt keyed by ID, under the same inference settings for each model. Missing responses fail. These six public questions only verify scoring and basic response behavior; they are not a representative benchmark and should not be used for training or superiority claims. Future evaluation requires independent held-out tasks, multilingual quality, factuality, coding test pass rates, latency, resource usage and safety tests. Record model version, hardware, runtime, sample count and uncertainty. Do not select benchmark tasks after seeing results.

## Release gates
- Local inference works with external inference disabled.
- Existing authentication and quota integration tests pass.
- Memory isolation, cancellation and failure handling are verified.
- Held-out evaluation with reproducible baselines is published.
- Operator reviews and approves production deployment.

Current status: proposal and smoke scorer only; no integrated inference, live benchmark results, or deployment.
