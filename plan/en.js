"use strict";
globalThis.RF_PLAN_EN={
 groups:["Rust foundations","Laravel Rust","Platform and SRE"],
 weeks:[
  ["First code and the compiler","Tell source, output, and errors apart.","A shop sign","Show output and explain one mistake you fixed."],
  ["Everyday Rust foundations","Store values, calculate, make decisions, and run a test.","A shop bill calculator","Show three inputs. Include a test that fails with the wrong implementation."],
  ["Ownership and data models","Borrow instead of copying, then group related data.","A model for a task and its status","Explain one moved-value error and fix it using a borrow."],
  ["Data, errors, and a first project","Count selected items and handle bad input.","A task counter","Test both a mixed list and an empty list. Add a case of your own."],
  ["From HTTP to Laravel Rust","Trace how a request reaches a handler and gets a response.","TaskFlow's first /healthz endpoint","Get 200 on the correct path and 404 on the wrong one. Note where the route is defined."],
  ["Database-backed TaskFlow","Create, read, update, and delete your own tasks.","TaskFlow: authentication and CRUD","Verify validation, ownership, and persistence separately."],
  ["Run and observe a local service","Use Git, a container, CI, and health signals step by step.","A lab with two health endpoints","Observe 200 when ready and 503 when not ready. Record the status and log."],
  ["Release, recover, and show your work","Make local setup repeatable for a new developer.","TaskFlow developer starter","Follow the README from a clean checkout. Keep evidence of tests, health checks, and a recovery drill."]
 ],
 resources:{
  hello:["Find the explanations of main, println!, and compiling.","After changing your first line"],
  play:["Run a small Rust example without installing anything. Do not paste secrets.","On day one or on a phone"],
  book:["Use examples to learn variables, types, and control flow.","Stage 2"],
  cargo:["Understand project creation, running, and testing.","After setting up Rust locally"],
  ownership:["Return here if the compiler reports a move or borrow error.","Stage 3"],
  rustlings:["Practice fixing small errors with compiler feedback.","When you are stuck on a topic"],
  errors:["Handle bad input without a panic.","Stage 4"],
  rusttest:["Add empty and boundary cases next to the successful one.","During the mini project"],
  install:["Follow the beta documentation for your CLI and prerequisites.","After Rust fundamentals"],
  lifecycle:["Trace routing, middleware, handlers, and responses.","After learning basic HTTP"],
  route:["Read a generated route before adding /healthz.","Stage 5"],
  migrate:["Create the task table and keep test data separate.","Before adding CRUD"],
  laratest:["Test validation, ownership, and request outcomes.","While building TaskFlow"],
  deploy:["Separate build, environment, migrations, and health checks.","After local tests pass"],
  git:["Review branches, commits, diffs, and recovery.","For your first local commit"],
  docker:["See which port belongs to the host and why loopback matters.","Docker lab"],
  actions:["Run the same checks on proposed Rust changes.","After local tests pass"],
  otel:["Pick the signal that answers your question: log, metric, or trace.","After your first incident drill"],
  kube:["Read how deployments, rollouts, and readiness fit together.","After Docker basics"],
  argo:["See how a controller reconciles Git and the live cluster.","After learning to read a manifest"],
  slo:["Choose the signal before setting a reliability target.","After the capstone"]
 }
};
