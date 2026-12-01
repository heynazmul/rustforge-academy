## 1. Control plane
Service catalog, template registry, provisioning request, deployment history ও policy boundary design করো। UI নয়, repeatable golden path মূল deliverable।

Design a catalog, template registry, provisioning requests, deployments and policy boundary.

## 2. Release policy
Authorized role, healthy service, passing CI ও positive error budget—সব gate pass হলে release। Emergency break-glass হলে পৃথক reviewed audited flow প্রয়োজন।

Require role, health, CI and budget gates; keep emergency exceptions separate.

## 3. Operational loop
GitOps reconcile → metrics/traces → alert/runbook → rollback → postmortem। FinOps-এ cost attribution owner team অনুযায়ী রাখো।

Connect reconciliation, telemetry, incident recovery and cost ownership.

## 4. Capstone acceptance
Release gate-এর positive/negative tests চালাও। Starter service metadata ও CI/K8s configuration থেকে local golden path build করো; full IDP, cross-team RBAC ও recovery demo evidence দাও।

Test the gate and extend the starter into a real golden path, RBAC and incident recovery demo.