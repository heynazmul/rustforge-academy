## 1. Request lifecycle
Laravel PHP Route::get-এর মতো Rust Router method/path match করে। Framework-এর generated src/routes.rs-এ web function থাকে।

Map the incoming method and path to a route and handler; inspect generated routes.

## 2. Handler
GET /greeting-এ async closure string ফেরত দেয়। Domain kata-তে status decision আলাদা রাখো; overlay-তে Router syntax দেখো।

Use an async GET handler. Keep the status model separate from framework execution.

## 3. Status codes
সঠিক GET 200, পরিচিত path কিন্তু ভুল method 405, unknown path 404—এগুলো conceptual cases; framework config অনুযায়ী বাস্তব response test করো।

Distinguish successful, method mismatch and unknown-path responses.

## 4. Verification
Pure decision test চালাও। Scaffold project-এ overlay adapt করে cargo check, laravel dev এবং HTTP tests চালাও।

Run the domain tests, then adapt the overlay into the generated framework and verify HTTP behavior.