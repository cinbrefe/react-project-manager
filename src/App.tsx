import type { ReactNode } from 'react';

import { useProjectState } from '@/hooks/useProjectState';

import Sidebar from '@/features/projects/Sidebar';
import NoProjectSelected from '@/features/projects/NoProjectSelected';
import ProjectForm from '@/features/projects/ProjectForm';
import Project from '@/features/projects/Project';

function App() {
	const {
		projects,
		selectedProjectId,
		selectedProject,
		handleStartedAddProject,
		handleAddProject,
		handleEditProject,
		handleCancelAddProject,
		handleViewProject,
		handleDeleteProject,
		handleAddTask,
		handleDeleteTask,
	} = useProjectState();

	let content: ReactNode;

	if (selectedProjectId === null) {
		content = <ProjectForm mode='create' onCancel={handleCancelAddProject} onSave={handleAddProject} />;
	} else if (selectedProjectId === undefined) {
		content = <NoProjectSelected onAddStartedProject={handleStartedAddProject} hasProjects={projects.length > 0} />;
	} else {
		content = (
			<Project
				key={selectedProjectId}
				project={selectedProject}
				onDelete={handleDeleteProject}
				onAddTask={handleAddTask}
				onDeleteTask={handleDeleteTask}
				onEdit={handleEditProject}
			/>
		);
	}

	return (
		<main className='w-full bg-card flex flex-col min-h-screen md:max-w-5xl md:mx-8 md:my-8 md:flex-row md:min-h-fit md:rounded-[8px] md:shadow-lg xl:mx-auto'>
			<Sidebar
				onAddStartedProject={handleStartedAddProject}
				projects={projects}
				onViewProject={handleViewProject}
				selectedProjectId={selectedProjectId}
			/>
			{content}
		</main>
	);
}

export default App;
