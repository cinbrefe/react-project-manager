import { useEffect, useRef, useState } from 'react';
import { Calendar, Pencil, Trash2 } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import ContentPanel from '@/components/ui/ContentPanel/ContentPanel';
import Tasks from '@/features/tasks/Tasks';
import Modal from '@/components/ui/Modal/Modal';
import ProjectForm from '@/features/projects/ProjectForm';
import type { ProjectFormData, Project as ProjectType } from '@/types';

type ProjectProps = {
	project: ProjectType | undefined;
	onDelete: () => void;
	onAddTask: (task: string) => void;
	onDeleteTask: (taskId: string) => void;
	onEdit: (data: ProjectFormData) => void;
};

export default function Project({ project, onDelete, onAddTask, onDeleteTask, onEdit }: ProjectProps) {
	const [modalOpen, setModalOpen] = useState(false);
	const [isEditing, setIsEditing] = useState(false);
	const editButtonRef = useRef<HTMLButtonElement>(null);
	// Only move focus when leaving edit mode, not when the project first appears.
	const wasEditing = useRef(false);

	// The Edit button doesn't exist while the form is showing, so focus it after React renders the view again.
	useEffect(() => {
		if (wasEditing.current && !isEditing) {
			editButtonRef.current?.focus();
		}
		wasEditing.current = isEditing;
	}, [isEditing]);

	if (!project) {
		return (
			<ContentPanel className='flex-1'>
				<p className='text-error'>Project not found.</p>
			</ContentPanel>
		);
	}

	if (isEditing) {
		return (
			<ProjectForm
				mode='edit'
				initialData={{ title: project.title, description: project.description, dueDate: project.dueDate }}
				onCancel={() => setIsEditing(false)}
				onSave={(data) => {
					onEdit(data);
					setIsEditing(false);
				}}
			/>
		);
	}

	const formattedDate = new Date(project.dueDate).toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	});

	return (
		<>
			<Modal
				isOpen={modalOpen}
				onClose={() => setModalOpen(false)}
				buttonCaption='Cancel'
				action={
					<Button
						variant='danger'
						onClick={() => {
							setModalOpen(false);
							onDelete();
						}}
					>
						Delete
					</Button>
				}
			>
				<h2 className='text-heading my-4'>{`Delete "${project.title}"?`}</h2>
				<p className='text-body mb-4'>
					This project and all of its tasks will be permanently deleted. This action cannot be undone.
				</p>
			</Modal>
			<ContentPanel>
				<header className='pb-4 mb-4'>
					<div className='flex items-start gap-2 justify-between mb-1'>
						<h1 className='text-page-title'>{project.title}</h1>
						<div className='flex items-center gap-2'>
							<Button
								ref={editButtonRef}
								variant='ghost'
								onClick={() => setIsEditing(true)}
								className='flex items-center gap-2'
							>
								<Pencil size={16} className='mr-1' />
								Edit
							</Button>
							<Button
								variant='ghost'
								onClick={() => setModalOpen(true)}
								className='flex items-center gap-2'
							>
								<Trash2 size={16} className='mr-1' />
								Delete
							</Button>
						</div>
					</div>
					<div className='inline-flex items-center gap-1.5 rounded-md bg-white border border-line text-xs text-ink-soft py-0.5 px-2.5 mb-3'>
						<Calendar size={13} className='shrink-0' />
						{formattedDate}
					</div>
					<p className='whitespace-pre-wrap'>{project.description}</p>
				</header>
				<Tasks tasks={project.tasks} onAddTask={onAddTask} onDeleteTask={onDeleteTask} />
			</ContentPanel>
		</>
	);
}
