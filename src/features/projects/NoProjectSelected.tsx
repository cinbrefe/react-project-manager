import noProjectsImg from '@/assets/no-projects.png';
import Button from '@/components/ui/Button/Button';
import ContentPanel from '@/components/ui/ContentPanel/ContentPanel';

type NoProjectSelectedProps = {
	onAddStartedProject: () => void;
	hasProjects: boolean;
};

export default function NoProjectSelected({ onAddStartedProject, hasProjects }: NoProjectSelectedProps) {
	const title = hasProjects ? 'Select a project' : 'Nothing here yet';
	const description = hasProjects
		? 'Select a project from the sidebar or create a new one to get started.'
		: 'Create your first project and start turning ideas into tasks.';
	const buttonLabel = hasProjects ? 'Create project' : 'Create your first project';

	return (
		<ContentPanel className='flex flex-col items-center justify-center flex-1 gap-4 text-center'>
			<img src={noProjectsImg} alt='' className='w-20 h-20 object-contain' />
			<h1 className='text-page-title'>{title}</h1>
			<p className='max-w-xs'>{description}</p>
			<div className='mt-2'>
				<Button onClick={onAddStartedProject}>{buttonLabel}</Button>
			</div>
		</ContentPanel>
	);
}
