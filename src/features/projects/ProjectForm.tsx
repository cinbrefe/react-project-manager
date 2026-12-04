import { useState, useRef } from 'react';

import Input from '@/components/ui/Input/Input';
import Button from '@/components/ui/Button/Button';
import Modal from '@/components/ui/Modal/Modal';
import ContentPanel from '@/components/ui/ContentPanel/ContentPanel';
import type { ProjectFormData } from '@/types';

type ProjectFormProps = {
	onSave: (data: ProjectFormData) => void;
	onCancel: () => void;
	mode: 'create' | 'edit';
	initialData?: ProjectFormData;
};

export default function ProjectForm({ onSave, onCancel, mode, initialData }: ProjectFormProps) {
	const title = useRef<HTMLInputElement>(null);
	const description = useRef<HTMLTextAreaElement>(null);
	const dueDate = useRef<HTMLInputElement>(null);

	const [modalOpen, setModalOpen] = useState(false);
	const [errors, setErrors] = useState<string[]>([]);

	const heading = mode === 'edit' ? 'Edit project' : 'New project';
	const subtitle = mode === 'edit' ? 'Update your project details.' : 'Add it to your project list.';
	const buttonLabel = mode === 'edit' ? 'Save changes' : 'Save';

	function handleClick() {
		const titleInput = title.current;
		const descriptionInput = description.current;
		const dueDateInput = dueDate.current;

		if (!titleInput || !descriptionInput || !dueDateInput) return;

		const enteredTitle = titleInput.value;
		const enteredDescription = descriptionInput.value;
		const enteredDueDate = dueDateInput.value;

		const newErrors: string[] = [];
		if (enteredTitle.trim() === '') newErrors.push('Title is required.');
		if (enteredDescription.trim() === '') newErrors.push('Description is required.');
		if (enteredDueDate.trim() === '') newErrors.push('Due date is required.');

		if (newErrors.length > 0) {
			setErrors(newErrors);
			setModalOpen(true);
			return;
		}

		onSave({
			title: enteredTitle,
			description: enteredDescription,
			dueDate: enteredDueDate,
		});
	}

	return (
		<>
			<Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} buttonCaption='OK'>
				<h2 className='text-heading my-4'>Invalid Input</h2>
				<p className='text-body mb-4'>Oops ... looks like you forgot to enter a value.</p>
				<p className='text-body mb-4'>Please make sure you provide a valid value for every input field.</p>
				<ul className='text-body list-disc list-inside'>
					{errors.map((error) => (
						<li key={error}>{error}</li>
					))}
				</ul>
			</Modal>
			<ContentPanel>
				<h1 className='text-page-title mb-2'>{heading}</h1>
				<p className='mb-8'>{subtitle}</p>
				<div>
					<Input
						label='Title'
						id='title'
						ref={title}
						placeholder='e.g. Website Redesign'
						defaultValue={initialData?.title}
					/>
					<Input
						label='Description'
						id='description'
						textarea
						ref={description}
						placeholder='What is this project about?'
						defaultValue={initialData?.description}
					/>
					<Input
						label='Due Date'
						id='due-date'
						type='date'
						ref={dueDate}
						defaultValue={initialData?.dueDate}
					/>
				</div>
				<div className='flex items-center justify-between gap-4 mt-6'>
					<Button variant='ghost' onClick={onCancel}>
						Cancel
					</Button>
					<Button onClick={handleClick}>{buttonLabel}</Button>
				</div>
			</ContentPanel>
		</>
	);
}
