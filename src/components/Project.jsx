import { useState } from "react";
import PropTypes from "prop-types";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import conzoHome from "../assets/conzo/conzo-home.jpg";
import eskedigoHome from "../assets/eskedigo/eskedigo-home.jpg";
import sahHome from "../assets/southern-atlantic/sah-home.jpg";
import complierHome from "../assets/complier/complier-home.jpg";
import hesaproHome from "../assets/hesapro/hesapro-home.jpg";

/* ---------- Content ----------
   Each project sits on a panel in its own product's brand colour,
   so the work, not the portfolio, sets the tone of each row. */

const projects = [
	{
		name: "Conzo Africa",
		kind: "Crypto and gift-card trading platform",
		role: "Frontend developer, contract",
		period: "2026",
		type: "web",
		platform: "Web",
		headline: "Built the admin dashboard that runs 3,000+ users and their trades",
		points: [
			"Search, filters and role-based access across users, trades and wallet transactions",
			"19 public pages in Next.js, including 11 SEO landing pages for Nigerian crypto and gift-card searches",
			"3 transactional email templates that render across major email clients",
		],
		stack: ["Next.js", "REST APIs", "HTML email"],
		link: { href: "https://www.conzo.africa", label: "Visit conzo.africa" },
		image: { src: conzoHome, alt: "Conzo home page for USD accounts, crypto, gift cards and bill payments" },
		panel: "#4a9e9c",
	},
	{
		name: "Eskedigo",
		kind: "Shopping and reservations app",
		role: "Mobile developer, contract",
		period: "2026",
		type: "mobile",
		platform: "iOS and Android",
		headline: "Put 5 reservation categories into one booking flow",
		points: [
			"React Native booking flow on the backend reservation API",
			"QR Scan & Pay and in-app payment screens",
			"Unblocked iOS dev builds in half a day by fixing native build and asset-bundling errors",
		],
		stack: ["React Native", "Expo", "TypeScript"],
		link: { href: "https://eskedigo.com", label: "Visit eskedigo.com" },
		image: {
			src: eskedigoHome,
			alt: "Eskedigo app home screen with store categories and partner supermarkets",
			phone: true,
		},
		panel: "#fcd3a8",
	},
	{
		name: "Southern Atlantic Hotels & Apartments",
		kind: "Hotel booking platform",
		role: "Software developer, contract",
		period: "2025",
		type: "web",
		platform: "Web",
		headline: "Took a hotel booking platform from contract start to live in 3 months",
		points: [
			"Designed the UI and built it in Next.js",
			"Live room availability, with bookings connected to payments and third-party services through REST APIs",
		],
		stack: ["Next.js", "REST APIs", "Payments"],
		link: { href: "https://southern-atlantic-hotel.vercel.app/home", label: "Visit the hotel site" },
		image: { src: sahHome, alt: "Southern Atlantic Hotels home page with a room booking bar" },
		panel: "#7a1d14",
	},
	{
		name: "Complier",
		kind: "Compliance platform for Nigerian businesses",
		role: "Frontend developer, contract",
		period: "2025 to 2026",
		type: "web",
		platform: "Web",
		headline: "Built the compliance-tracking, document and workflow screens",
		points: ["Built in Next.js with WebSockets", "One of a 2-person frontend team"],
		stack: ["Next.js", "WebSockets"],
		link: { href: "https://regfy-frontend.vercel.app/", label: "Visit Complier" },
		image: { src: complierHome, alt: "Complier home page with a compliance dashboard preview" },
		panel: "#d9e1fb",
	},
	{
		name: "Hesapro",
		kind: "Gaming-account marketplace, for Bridge Technology Development",
		role: "Web developer, contract",
		period: "2024",
		type: "web",
		platform: "Web",
		headline: "Built the marketplace frontend for 3 game catalogues",
		points: ["Fortnite, Valorant and Steam listings with paginated REST data", "Sign-in for buyers"],
		stack: ["React", "REST APIs"],
		link: { href: "https://hesapro-project.vercel.app/", label: "View live demo" },
		image: { src: hesaproHome, alt: "Hesapro home page showing game catalogues", focus: "center top" },
		panel: "#4c2a8a",
	},
];

const backendProjects = [
	{
		name: "Token-authenticated REST API",
		description: "Django REST Framework API with per-user data, pagination and generic views.",
		stack: "Django REST Framework",
	},
	{
		name: "Product management API",
		description: "Django and DRF API with image uploads and a templated admin front end.",
		stack: "Django, DRF",
	},
	{
		name: "Rate limiter and design patterns",
		description: "A rate limiter in Python, plus 7 design patterns implemented with and without the pattern.",
		stack: "Python",
	},
];

const FILTERS = [
	{ id: "all", label: "All" },
	{ id: "web", label: "Web" },
	{ id: "mobile", label: "Mobile" },
	{ id: "backend", label: "Backend" },
];

const countFor = (id) => {
	if (id === "all") return projects.length + backendProjects.length;
	if (id === "backend") return backendProjects.length;
	return projects.filter((p) => p.type === id).length;
};

/* ---------- Pieces ---------- */

const focusRing =
	"focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";

const projectShape = PropTypes.shape({
	name: PropTypes.string.isRequired,
	kind: PropTypes.string.isRequired,
	role: PropTypes.string.isRequired,
	period: PropTypes.string.isRequired,
	platform: PropTypes.string.isRequired,
	headline: PropTypes.string.isRequired,
	points: PropTypes.arrayOf(PropTypes.string).isRequired,
	stack: PropTypes.arrayOf(PropTypes.string).isRequired,
	link: PropTypes.shape({ href: PropTypes.string, label: PropTypes.string }).isRequired,
	image: PropTypes.shape({
		src: PropTypes.string,
		alt: PropTypes.string,
		phone: PropTypes.bool,
		focus: PropTypes.string,
	})
		.isRequired,
	panel: PropTypes.string.isRequired,
});

const Panel = ({ project }) => {
	const { image, panel, link } = project;
	return (
		<a
			href={link.href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`${link.label} (opens in a new tab)`}
			className={`group relative block aspect-[16/11] overflow-hidden rounded-lg ${focusRing}`}
			style={{ backgroundColor: panel }}
		>
			{image.phone ? (
				<img
					src={image.src}
					alt={image.alt}
					loading="lazy"
					className="absolute left-1/2 top-[9%] h-[112%] w-auto max-w-none -translate-x-1/2 rounded-2xl shadow-[0_30px_60px_-24px_rgba(80,30,0,0.55)] transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-2"
				/>
			) : (
				<img
					src={image.src}
					alt={image.alt}
					loading="lazy"
					style={{ objectPosition: image.focus || "left top" }}
					className="absolute left-[8%] top-[12%] h-full w-full max-w-none object-cover rounded-tl-md shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-2"
				/>
			)}
		</a>
	);
};
Panel.propTypes = { project: projectShape.isRequired };

const Facts = ({ project }) => (
	<dl className="mt-8 grid grid-cols-[max-content_1fr] gap-x-8 gap-y-2.5 border-t border-stone-200 pt-6 text-[15px]">
		<dt className="text-stone-500">Role</dt>
		<dd className="text-stone-800">{project.role}</dd>
		<dt className="text-stone-500">Year</dt>
		<dd className="text-stone-800">{project.period}</dd>
		<dt className="text-stone-500">Platform</dt>
		<dd className="text-stone-800">{project.platform}</dd>
		<dt className="text-stone-500">Built with</dt>
		<dd className="text-stone-800">{project.stack.join(", ")}</dd>
	</dl>
);
Facts.propTypes = { project: projectShape.isRequired };

const CaseStudy = ({ project }) => (
	<article className="grid gap-10 lg:grid-cols-12 lg:gap-16">
		<div className="lg:order-2 lg:col-span-7">
			<Panel project={project} />
		</div>

		<div className="lg:order-1 lg:col-span-5 lg:pt-2">
			<h3 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-stone-900">
				{project.name}
			</h3>
			<p className="mt-2 text-[15px] text-stone-500">{project.kind}</p>

			<p className="mt-6 max-w-[34ch] text-[20px] leading-[1.45] text-stone-800">{project.headline}</p>

			<ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-stone-600">
				{project.points.map((point) => (
					<li key={point} className="relative pl-5">
						<span
							className="absolute left-0 top-[0.8em] h-px w-2.5 bg-stone-400"
							aria-hidden="true"
						/>
						{point}
					</li>
				))}
			</ul>

			<Facts project={project} />

			<a
				href={project.link.href}
				target="_blank"
				rel="noopener noreferrer"
				className={`group mt-8 inline-flex items-center gap-2.5 rounded-sm text-[15px] font-semibold text-stone-900 ${focusRing}`}
			>
				<span className="border-b-2 border-brand pb-0.5">{project.link.label}</span>
				<FaArrowRight
					size={12}
					aria-hidden="true"
					className="text-brand transition-transform duration-300 motion-safe:group-hover:translate-x-1"
				/>
			</a>
		</div>
	</article>
);
CaseStudy.propTypes = { project: projectShape.isRequired };

const BackendWork = () => (
	<div>
		<div className="flex flex-wrap items-end justify-between gap-4">
			<div>
				<h3 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-stone-900">
					Backend and API work
				</h3>
				<p className="mt-2 text-[15px] text-stone-500">APIs and tools in Python and Django.</p>
			</div>
			<a
				href="https://github.com/kingdamie"
				target="_blank"
				rel="noopener noreferrer"
				className={`inline-flex items-center gap-2 rounded-sm text-[15px] font-semibold text-stone-900 ${focusRing}`}
			>
				<FaGithub aria-hidden="true" />
				<span className="border-b-2 border-brand pb-0.5">See the code on GitHub</span>
			</a>
		</div>

		<ul className="mt-8 border-b border-stone-200">
			{backendProjects.map((p) => (
				<li
					key={p.name}
					className="grid gap-1 border-t border-stone-200 py-5 md:grid-cols-12 md:gap-8"
				>
					<p className="font-semibold text-stone-900 md:col-span-4">{p.name}</p>
					<p className="text-[15px] leading-relaxed text-stone-600 md:col-span-6">{p.description}</p>
					<p className="text-[15px] text-stone-500 md:col-span-2 md:text-right">{p.stack}</p>
				</li>
			))}
		</ul>
	</div>
);

/* ---------- Section ---------- */

const Project = () => {
	const [filter, setFilter] = useState("all");

	const visible = filter === "all" ? projects : projects.filter((p) => p.type === filter);
	const showBackend = filter === "all" || filter === "backend";

	return (
		<div className="page">
			<div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8 pb-12 md:pb-16">
				<div>
					<h2 className="text-[38px] font-bold leading-tight text-brand">Selected work</h2>
					<p className="mt-3 max-w-[48ch] text-[17px] leading-relaxed text-stone-600">
						Products I&rsquo;ve designed and built for clients from 2024 to 2026, across web, mobile
						and backend.
					</p>
				</div>

				<div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-7 gap-y-3">
					{FILTERS.map((f) => {
						const active = filter === f.id;
						return (
							<button
								key={f.id}
								type="button"
								aria-pressed={active}
								onClick={() => setFilter(f.id)}
								className={`cursor-pointer rounded-sm border-b-2 pb-1.5 text-[15px] transition-colors ${focusRing} ${
									active
										? "border-brand font-semibold text-stone-900"
										: "border-transparent text-stone-500 hover:text-stone-900"
								}`}
							>
								{f.label}
								<span className="ml-1.5 tabular-nums text-stone-400">{countFor(f.id)}</span>
							</button>
						);
					})}
				</div>
			</div>

			<div className="space-y-28 md:space-y-36">
				{visible.map((project) => (
					<CaseStudy key={project.name} project={project} />
				))}
				{showBackend && <BackendWork />}
			</div>
		</div>
	);
};

export default Project;
