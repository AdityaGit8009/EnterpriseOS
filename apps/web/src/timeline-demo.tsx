import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ProjectTimeline } from './PlanningViews';
import { Badge } from './ui';
import type { Row } from './data';
import './styles.css';

const projects: Row[] = [{ id: '1', name: 'Warehouse onboarding' }];
const sprints: Row[] = [{ id: 's1', startDate: '2026-10-08', endDate: '2026-10-12' }];
const tasks: Row[] = [
  { id: 't1', projectId: '1', name: 'Document receiving workflow', startDate: '2026-10-03', dueDate: '2026-10-07', status: 'DONE' },
  { id: 't2', projectId: '1', name: 'Train warehouse staff', sprintId: 's1', status: 'IN_PROGRESS' },
  { id: 't3', projectId: '1', name: 'Review opening counts', startDate: '2026-10-12', dueDate: '2026-10-15', status: 'PENDING' },
];
const milestones: Row[] = [{ id: 'm1', projectId: '1', name: 'Pilot launch', dueDate: '2026-10-16' }];

function Demo() {
  const [selected, setSelected] = useState<Row>();
  return (
    <main style={{ width: 'min(1200px, calc(100% - 2rem))', margin: '2rem auto' }}>
      <header style={{ marginBottom: '1.5rem' }}>
        <h1>EnterpriseOS Project Planning Demo</h1>
        <p>Explore the timeline with fictional project records. Zoom the schedule or select a task to view its details.</p>
      </header>
      <ProjectTimeline tasks={tasks} projects={projects} sprints={sprints} milestones={milestones} onTask={setSelected} />
      {selected && (
        <section className="panel" aria-label="Selected task" aria-live="polite" style={{ marginTop: '1rem' }}>
          <h2>{selected.name}</h2>
          <p>{projects[0].name}</p>
          <Badge value={selected.status} />
        </section>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<Demo />);
