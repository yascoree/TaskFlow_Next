import AddProjectForm from './AddProjectForm';
import { deleteProject } from '../actions/projects';

export default async function DashboardPage() {
  const res = await fetch('http://localhost:3000/api/projects', { cache: 'no-store' });
  const projects = await res.json();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <AddProjectForm />
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {projects.map((p: any) => (
          <li
            key={p.id}
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'center',
              marginBottom: 8,
              padding: '8px 12px',
              border: '1px solid #ddd',
              borderRadius: 4,
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: p.color,
                display: 'inline-block',
              }}
            />
            <a href={`/projects/${p.id}`} style={{ flex: 1, color: '#1B8C3E', textDecoration: 'none' }}>
              {p.name}
            </a>
            <form action={deleteProject} style={{ display: 'inline' }}>
              <input type="hidden" name="id" value={p.id} />
              <button
                type="submit"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.2em',
                }}
              >
                🗑️
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
