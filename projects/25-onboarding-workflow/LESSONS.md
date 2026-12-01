## 1. Workflow
Welcome, durable delay, follow-up—তিনটি step। Worker-এর RAM নয়, persisted state থেকে resume করার design প্রয়োজন।

Design a three-step workflow with persisted progress.

## 2. Checkpoint
completed=0 হলে step 1; 1 হলে step 2; 2 হলে step 3; 3 বা বেশি হলে None।

Map completed checkpoints to the next pending step.

## 3. Side effects
Checkpoint alone exactly-once external email guarantee করে না। Stable idempotency key/transactional outbox ব্যবহার করো।

Checkpointing is not an exactly-once external-side-effect guarantee.

## 4. Test
Start, resumed এবং completed state assert করো। Actual workflow restart ও duplicate notification tests লিখো।

Test checkpoint transitions, then verify real restart and deduplication.