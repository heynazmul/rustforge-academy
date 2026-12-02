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
