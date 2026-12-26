import { HOME } from '@/constants/paths';

export default function ErrorPage() {
	return (
		<main className="flex flex-col items-center justify-center min-h-screen px-6 text-center gap-y-6">
			<h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">Something went wrong</h1>
			<p className="text-base text-zinc-300">An unexpected error happened while showing this page.</p>
			<a href={`#${HOME}`} className="font-bold text-indigo-300 hover:text-indigo-200">
				Go back to the home page
			</a>
		</main>
	);
}
