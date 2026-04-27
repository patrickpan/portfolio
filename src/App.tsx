import styles from "./App.module.css";

type Project = {
	title: string;
	description: string;
	stack: string[];
	href: string;
	status: string;
	highlights: string[];
};

type Technology = {
	name: string;
	logo: "react" | "typescript" | "vite";
};

const featuredProject: Project = {
	title: "Panda Type",
	description:
		"A typing test with a 3D moving background, live letter feedback, and a concise results screen for speed and accuracy.",
	stack: ["React", "TypeScript", "React Three Fiber"],
	href: "https://panda-type.surge.sh",
	status: "Live typing test",
	highlights: [
		"Starts instantly with generated word prompts and letter-level feedback.",
		"3D background scene that reacts to typing progress",
		"Reports WPM, raw WPM, accuracy, time, and a quick test-again loop.",
	],
};

const technologies: Technology[] = [
	{ name: "React", logo: "react" },
	{ name: "TypeScript", logo: "typescript" },
	{ name: "Vite", logo: "vite" },
];

const email = "patrick.pan.professional@gmail.com";

function TechLogo({ type }: { type: Technology["logo"] }) {
	if (type === "react") {
		return (
			<svg viewBox="0 0 64 64" aria-hidden="true">
				<circle cx="32" cy="32" r="4.5" />
				<ellipse cx="32" cy="32" rx="25" ry="9" />
				<ellipse cx="32" cy="32" rx="25" ry="9" transform="rotate(60 32 32)" />
				<ellipse cx="32" cy="32" rx="25" ry="9" transform="rotate(120 32 32)" />
			</svg>
		);
	}

	if (type === "typescript") {
		return (
			<svg viewBox="0 0 64 64" aria-hidden="true">
				<rect x="9" y="9" width="46" height="46" rx="8" />
				<path d="M19 25h22M30 25v24M41 47c2 2 5 3 8 2 3-1 4-5 1-7-2-1-5-2-7-3-4-2-3-8 2-9 3-1 6 0 8 2" />
			</svg>
		);
	}

	return (
		<svg viewBox="0 0 64 64" aria-hidden="true">
			<path d="M11 13l21 38 21-38-15 3-6 11-6-11-15-3z" />
			<path d="M32 51l6-35-12 11 6 24z" />
		</svg>
	);
}

function App() {
	return (
		<main className={styles.page}>
			<section className={styles.hero} aria-labelledby="portfolio-title">
				<div className={styles.heroBackdrop} aria-hidden="true" />
				<nav className={styles.nav} aria-label="Portfolio navigation">
					<a className={styles.brand}>PP</a>
					<div className={styles.navLinks}>
						<a href="#projects">Projects</a>
						<a href="#contact">Contact</a>
					</div>
				</nav>

				<div className={styles.heroGrid}>
					<div className={styles.heroCopy}>
						<p className={styles.eyebrow}>Portfolio</p>
						<h1 id="portfolio-title">Patrick Pan</h1>
						<p className={styles.intro}>
							React & TypeScript Specialist
							<br /> Driving Performance, Reliability & User Experience
						</p>

						<div className={styles.heroActions}>
							<a className={styles.primaryAction} href="#projects">
								View projects
							</a>
							<a className={styles.secondaryAction} href={`mailto:${email}`}>
								Get in touch
							</a>
						</div>
					</div>

					<div
						className={styles.showcasePanel}
						aria-label="Portfolio highlights"
					>
						<div className={styles.panelHeader}>
							<span>Tech Stack</span>
						</div>
						<div className={styles.orbitalDisplay}>
							<span className={styles.core}></span>
							<span className={styles.ringOne} />
							<span className={styles.ringTwo} />
							<span className={styles.sparkOne} />
							<span className={styles.sparkTwo} />
						</div>
						<div className={styles.technologies}>
							{technologies.map((technology) => (
								<div key={technology.name}>
									<span className={styles.techLogo}>
										<TechLogo type={technology.logo} />
									</span>
									<span>
										<strong>{technology.name}</strong>
									</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			<section
				className={styles.projectsSection}
				id="projects"
				aria-labelledby="projects-title"
			>
				<div className={styles.sectionHeader}>
					<p className={styles.eyebrow}>Works</p>
				</div>

				<div className={styles.featuredProject}>
					<div className={styles.featuredProjectCopy}>
						<div className={styles.projectMeta}>
							<span>{featuredProject.status}</span>
							<span>01</span>
						</div>
						<h3>{featuredProject.title}</h3>
						<p>{featuredProject.description}</p>
						<div className={styles.stackList}>
							{featuredProject.stack.map((item) => (
								<span key={item}>{item}</span>
							))}
						</div>
						<a
							className={styles.projectLink}
							href={featuredProject.href}
							rel="noreferrer"
							target="_blank"
						>
							Open project
						</a>
					</div>

					<div className={styles.projectPreviewColumn}>
						<a
							className={styles.previewWindow}
							href={featuredProject.href}
							rel="noreferrer"
							target="_blank"
							aria-label="Open Panda Type live preview"
						>
							<div className={styles.windowChrome} aria-hidden="true">
								<span />
								<span />
								<span />
							</div>
							<img
								src="/panda-type-screenshot.png"
								alt="Screenshot of the Panda Type typing test interface"
							/>
						</a>

						<div
							className={styles.projectDetails}
							aria-label="Project highlights"
						>
							<p className={styles.eyebrow}>Highlights</p>
							<ul>
								{featuredProject.highlights.map((highlight) => (
									<li key={highlight}>{highlight}</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</section>

			<section
				className={styles.contactBand}
				id="contact"
				aria-labelledby="contact-title"
			>
				<div>
					<h2 id="contact-title">
						Feel free to contact me at <a href={`mailto:${email}`}>{email}</a>
					</h2>
				</div>
			</section>
		</main>
	);
}

export default App;
