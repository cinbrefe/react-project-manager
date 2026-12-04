import { useState } from 'react';

import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Project, ProjectFormData } from '@/types';

export function useProjectState() {
	const [projects, setProjects] = useLocalStorage<Project[]>('projects', []);
	const [selectedProjectId, setSelectedProjectId] = useState<string | null | undefined>(undefined);

	function handleStartedAddProject() {
		setSelectedProjectId(null);
	}

	function handleAddProject(projectData: ProjectFormData) {
		const newProject: Project = {
			...projectData,
			id: Math.random().toString(),
			tasks: [],
		};

		setProjects((prev) => [...prev, newProject]);
		setSelectedProjectId(newProject.id);
	}

	function handleCancelAddProject() {
		setSelectedProjectId(undefined);
	}

	function handleViewProject(projectId: string) {
		setSelectedProjectId(projectId);
	}

	function handleDeleteProject() {
		const remaining = projects.filter((project) => project.id !== selectedProjectId);

		setProjects(remaining);
		setSelectedProjectId(remaining.length > 0 ? remaining[0].id : undefined);
	}

	function handleAddTask(text: string) {
		setProjects((prev) =>
			prev.map((project) =>
				project.id === selectedProjectId
					? { ...project, tasks: [...project.tasks, { id: Math.random().toString(), text }] }
					: project,
			),
		);
	}

	function handleDeleteTask(taskId: string) {
		setProjects((prev) =>
			prev.map((project) =>
				project.id === selectedProjectId
					? { ...project, tasks: project.tasks.filter((task) => task.id !== taskId) }
					: project,
			),
		);
	}

	const selectedProject = projects.find((project) => project.id === selectedProjectId);

	return {
		projects,
		selectedProjectId,
		selectedProject,
		handleStartedAddProject,
		handleAddProject,
		handleCancelAddProject,
		handleViewProject,
		handleDeleteProject,
		handleAddTask,
		handleDeleteTask,
	};
}
