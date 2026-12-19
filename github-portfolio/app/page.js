import { userData } from "@/data/user-data";
import Contributions from "./components/contributions";
import HeroSection from "./components/hero-section";
import GitLanguage from "./components/language";
import Projects from "./components/projects";
import Rank from "./components/rank";
import GitStats from "./components/stats";

// Optional server-side token (never sent to the browser). Unauthenticated
// requests are limited to 60/hour per IP, which shared CI runners exhaust.
const githubHeaders = process.env.GITHUB_TOKEN
	? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
	: {};

async function getGitProfile() {
	const res = await fetch(`https://api.github.com/users/${userData.githubUser}`, {
		headers: githubHeaders,
	});
	if (!res.ok) {
		throw new Error(`Failed to fetch data from GitHub (HTTP ${res.status})`);
	}

	return await res.json();
}

async function getGitProjects() {
	const res = await fetch(
		`https://api.github.com/search/repositories?q=user:${userData.githubUser}+fork:false&sort=stars&per_page=10&type=Repositories`,
		{ headers: githubHeaders }
	);

	if (!res.ok) {
		throw new Error(`Failed to fetch data from GitHub (HTTP ${res.status})`);
	}

	return await res.json();
}

export default async function Home() {
	const profile = await getGitProfile();
	const projects = await getGitProjects();

	return (
		<>
			<HeroSection profile={profile} />
			<GitStats />
			<Projects projects={projects.items} profile={profile} />
			<GitLanguage />
			<Rank />
			<Contributions />
		</>
	);
}

export async function generateMetadata({ params, searchParams }, parent) {
	const profile = await getGitProfile();

	return {
		title: `GitHub Profile of ${profile.name}`,
		description: profile.description,
	};
}
