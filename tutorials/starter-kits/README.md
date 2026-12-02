# TaskFlow workshop

React: pinned official starter source https://github.com/laravel/laravel-rust-flux-react/tree/83ece10746326977b546ec6a5320dcc3fac4e960

Vue: guided adaptation of the same Rust backend, not a separately verified community kit. Official framework docs: https://laravel.com/rust/docs/inertia. The examples are integration snippets; learner implements the actual database-backed CRUD. Never migrate a production database.

## react
### 1. Setup
প্রকৃত React starter kit clone করো। Cargo, Node ও নতুন Laravel CLI যাচাই করো। আলাদা PostgreSQL database-এ migration চালাও; production database নয়। PHP composer-এর মতো Cargo dependencies Rust build পরিচালনা করে।

Clone the pinned starter kit, verify toolchains and configure a disposable PostgreSQL database. Run the server.

```
git clone https://github.com/laravel/laravel-rust-flux-react.git taskflow
cd taskflow
git checkout 83ece10746326977b546ec6a5320dcc3fac4e960
rustc --version
node --version
laravel --version
npm ci
cp .env.example .env
# Set DATABASE_URL to a new disposable PostgreSQL database.
laravel key:generate
laravel migrate
laravel dev
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/README.md

Checkpoint: Welcome এবং login page local server-এ চালাও।

### 2. Request lifecycle
PHP routes/web.php-এর মতো src/routes/web.rs-এ route group দেখো। Controller-এর পরিবর্তে async handler Inertia Page ফেরত দেয়। Middleware-এ Authenticate guest-কে login-এ পাঠায়।

Trace routing, authentication middleware, async handler and Inertia page resolution.

```
// Existing authenticated route
route.get("/dashboard", dashboard::show);
// Handler:
// inertia::render("Dashboard", ())
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/src/routes/web.rs

Checkpoint: Route থেকে Dashboard component পর্যন্ত flow trace করো।

### 3. Authentication
Registration, login, logout ও password reset upstream-এ আছে। Typed Login struct, ValidRequest<Login>, Auth<User> এবং পাঁচবারের rate-limit rule পড়ো। Session security framework-এর ওপর রাখো।

Study the actual login validation, Auth<User>, rate limit and session behavior. Run the existing authentication tests.

```
cargo test --test auth
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/src/http/handlers/auth/sessions.rs

Checkpoint: Guest redirect ও wrong-password tests চালাও।

### 4. Dashboard components
Dashboard-এ typed Task props দিয়ে TaskList component তৈরি করো। React useState দিয়ে open-only filter। প্রথমে fixture, পরে Inertia server props connect করো।

Add the TaskList component to the dashboard with fixture props, then connect real server props.

```
import { useState } from 'react';
type Task = { id: number; title: string; completed: boolean };
export default function TaskList({ tasks }: { tasks: Task[] }) {
  const [openOnly, setOpenOnly] = useState(false);
  const visible = tasks.filter(t => !openOnly || !t.completed);
  return <section>
    <h1>My tasks</h1>
    <button onClick={() => setOpenOnly(!openOnly)}>Toggle open tasks</button>
    <ul>{visible.map(t => <li key={t.id}>{t.completed ? '✓ ' : ''}{t.title}</li>)}</ul>
  </section>;
}
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/resources/js/pages/Dashboard.tsx

Checkpoint: দুটি fixture task দিয়ে filter যাচাই করো।

### 5. Database and models
Task model-এ id, user_id, title, completed ও timestamps থাকবে। user_id foreign key/index দাও। Existing User typed model এবং official migrations docs অনুসরণ করো; migration local-এ test করো।

Create a Task model and migration using the version-matched framework conventions. Enforce owner relationships.

```
// Schema design, not a framework API:
// tasks(id, user_id, title, completed, created_at, updated_at)
// Foreign key: user_id -> users.id
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/src/models/user.rs

Checkpoint: দুই user-এর task আলাদাভাবে persist করো।

### 6. Protected CRUD
GET /tasks, POST /tasks, PATCH /tasks/{task}, DELETE /tasks/{task} তৈরি করো। Authenticated user থেকে owner scope নাও। title trim করে 1–120 characters validate করো। Cross-user access reject; success redirect, validation error render।

Implement authenticated owner-scoped CRUD, input validation, redirects and errors. Never trust a client-supplied owner ID.

```
// Route design (pseudocode)
GET /tasks
POST /tasks
PATCH /tasks/{task}
DELETE /tasks/{task}
// Authenticate -> scope -> validate -> persist
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/src/routes/web.rs

Checkpoint: CRUD persistence, invalid title ও cross-user denial test করো।

### 7. Integration tests
Existing tests/auth.rs-এর Application, acting_as ও assert_inertia pattern অনুসরণ করো। Guest, create, edit, delete, validation এবং cross-user access test যোগ করো।

Extend the upstream test harness with CRUD, validation and owner isolation tests. Run the build and test suite.

```
cargo fmt --all -- --check
cargo clippy --all-targets -- -D warnings
cargo test
npm run types:check
npm run build
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/tests/auth.rs

Checkpoint: প্রকৃত compiler/test output সংরক্ষণ করো।

### 8. Ship TaskFlow
Git-এ working app commit করো। TLS, secrets, migration, backup/restore, worker health ও rollback plan যাচাই করো। Rust backend hosting আলাদা production task।

Commit the working local application, record test evidence and prepare a deployment checklist.

```
git diff --check
cargo test
npm run build
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/README.md

Checkpoint: Running local app, screenshot, commit এবং test logs রাখো।

## vue
### 1. Vue baseline
Verified React kit আলাদা taskflow-vue clone-এ চালিয়ে backend ও auth test আগে যাচাই করো। Vue path একই backend-এর migration tutorial; উদ্ধৃত community kit-এর exact copy নয়।

Start with a separate clone of the verified React kit; establish a passing backend baseline before migrating to Vue.

```
git clone https://github.com/laravel/laravel-rust-flux-react.git taskflow-vue
cd taskflow-vue
git checkout 83ece10746326977b546ec6a5320dcc3fac4e960
rustc --version
node --version
laravel --version
npm ci
cp .env.example .env
# Set DATABASE_URL to a new disposable PostgreSQL database.
laravel key:generate
laravel migrate
laravel dev
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/README.md

Checkpoint: Backend ও auth flow আগে চালাও।

### 2. Vue adapter migration
Vue 3, Inertia Vue adapter এবং Vue Vite plugin-এর compatible versions বেছে নাও। app.tsx, Vite/SSR configuration, layouts ও page resolver-এ React-specific imports বদলাও। সব entrypoint port হওয়ার আগে React dependencies সরিও না।

Replace React-specific entrypoints, layouts, page resolution, SSR and UI wrappers using compatible Vue/Inertia tooling.

```
npm install vue @inertiajs/vue3
npm install -D @vitejs/plugin-vue
# Adapt Vite and Inertia setup using version-matched docs.
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/resources/js/app.tsx

Checkpoint: Welcome.vue ও Dashboard.vue একই Rust route-এ resolve করো।

### 3. Vue auth forms
Login/Register/Reset pages-এর route, form fields ও validation contract অপরিবর্তিত রাখো। useForm দিয়ে errors ও processing state render করো। Rust authentication অপরিবর্তিত থাকবে।

Port existing authentication pages to Vue while preserving backend form contracts and validation.

```
import { useForm } from '@inertiajs/vue3';
const form = useForm({ email: '', password: '', remember: false });
// Submit with form.post('/login');
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/src/http/handlers/auth/sessions.rs

Checkpoint: সব auth flow ও existing Rust tests যাচাই করো।

### 4. Vue dashboard
Vue SFC-তে defineProps, ref, computed ও v-for দিয়ে TaskList বানাও। React useState-এর মতো ref reactive state রাখে; computed filter derives data। Fixture থেকে real Inertia props-এ যাও।

Implement the same typed TaskList with Vue reactivity. Replace fixtures with server props.

```
<script setup lang="ts">
import { computed, ref } from 'vue';
type Task = { id: number; title: string; completed: boolean };
const props = defineProps<{ tasks: Task[] }>();
const openOnly = ref(false);
const visible = computed(() => props.tasks.filter(t => !openOnly.value || !t.completed));
</script>
<template>
  <section>
    <h1>My tasks</h1>
    <button @click="openOnly = !openOnly">Toggle open tasks</button>
    <ul><li v-for="t in visible" :key="t.id">{{ t.completed ? '✓ ' : '' }}{{ t.title }}</li></ul>
  </section>
</template>
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/resources/js/pages/Dashboard.tsx

Checkpoint: React-এর মতো open-only filter যাচাই করো।

### 5. Database and models
Task model-এ id, user_id, title, completed ও timestamps থাকবে। user_id foreign key/index দাও। Existing User typed model এবং official migrations docs অনুসরণ করো; migration local-এ test করো।

Create a Task model and migration using the version-matched framework conventions. Enforce owner relationships.

```
// Schema design, not a framework API:
// tasks(id, user_id, title, completed, created_at, updated_at)
// Foreign key: user_id -> users.id
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/src/models/user.rs

Checkpoint: দুই user-এর task আলাদাভাবে persist করো।

### 6. Protected CRUD
GET /tasks, POST /tasks, PATCH /tasks/{task}, DELETE /tasks/{task} তৈরি করো। Authenticated user থেকে owner scope নাও। title trim করে 1–120 characters validate করো। Cross-user access reject; success redirect, validation error render।

Implement authenticated owner-scoped CRUD, input validation, redirects and errors. Never trust a client-supplied owner ID.

```
// Route design (pseudocode)
GET /tasks
POST /tasks
PATCH /tasks/{task}
DELETE /tasks/{task}
// Authenticate -> scope -> validate -> persist
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/src/routes/web.rs

Checkpoint: CRUD persistence, invalid title ও cross-user denial test করো।

### 7. Vue integration tests
Rust backend tests পুনরায় চালাও। Vue SFC type checking-এর জন্য compatible vue-tsc configure করো; পুরোনো React tsc script যথেষ্ট নয়। Vite build ও browser form behavior পরীক্ষা করো।

Re-run Rust tests, configure Vue-aware type checking and verify the Vite build.

```
cargo test
npm run build
# Configure compatible vue-tsc checking.
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/tests/auth.rs

Checkpoint: Vue UI ও Rust backend integration verify করো।

### 8. Ship TaskFlow
Git-এ working app commit করো। TLS, secrets, migration, backup/restore, worker health ও rollback plan যাচাই করো। Rust backend hosting আলাদা production task।

Commit the working local application, record test evidence and prepare a deployment checklist.

```
git diff --check
cargo test
npm run build
```

Source: https://github.com/laravel/laravel-rust-flux-react/blob/83ece10746326977b546ec6a5320dcc3fac4e960/README.md

Checkpoint: Running local app, screenshot, commit এবং test logs রাখো।