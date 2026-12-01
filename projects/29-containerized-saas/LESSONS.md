## 1. Image vs container
Image immutable artifact; container running process। Dockerfile-এ build stage ও non-root runtime রাখো; secret image layer-এ ঢোকাবে না।

Distinguish images and containers; use a non-root runtime and no baked secrets.

## 2. Health contract
Database reachable এবং migrations ready হলে readiness true। Liveness আলাদা; dependency outage-এ restart storm এড়াও।

Separate readiness from liveness; require dependencies for readiness.

## 3. Storage
SQLite বা PostgreSQL data container writable layer-এ হারাতে পারে; volume এবং backup plan রাখো। Compose local-only bind করো।

Use persistent storage, backup procedures and local-only bindings.

## 4. Test
Ready, database down ও migration pending assert করো। Supplied Dockerfile example build/run করে non-root process যাচাই করো।

Test readiness logic and then validate the actual image and volume behavior.