import {
	FaCode,
	FaMobileAlt,
	FaServer,
	FaTachometerAlt,
	FaPlug,
	FaGlobe,
	FaEnvelopeOpenText,
	FaBolt,
} from "react-icons/fa";

const services = [
	{
		icon: <FaCode />,
		title: "Web App Development",
		description:
			"Production web apps in React and Next.js with TypeScript and Tailwind CSS, from design to deployment.",
	},
	{
		icon: <FaTachometerAlt />,
		title: "Admin Dashboards",
		description:
			"Dashboards with search, filters and role-based access for running users, transactions and metrics.",
	},
	{
		icon: <FaMobileAlt />,
		title: "Mobile Apps",
		description:
			"Cross-platform iOS and Android apps in React Native and Expo, including booking and payment flows.",
	},
	{
		icon: <FaServer />,
		title: "Backend & REST APIs",
		description:
			"REST APIs and backend services in Python, Django and Django REST Framework, with token authentication.",
	},
	{
		icon: <FaPlug />,
		title: "Payment & API Integration",
		description:
			"Integrating payment, accounting and other third-party APIs into web, mobile and backend apps.",
	},
	{
		icon: <FaGlobe />,
		title: "SEO Landing Pages",
		description:
			"Fast, search-friendly landing and content pages built in Next.js.",
	},
	{
		icon: <FaEnvelopeOpenText />,
		title: "Transactional Emails",
		description:
			"Hand-coded email templates that render responsively across major email clients.",
	},
	{
		icon: <FaBolt />,
		title: "Performance & Debugging",
		description:
			"Speeding up slow apps and fixing build, state and API integration issues.",
	},
];

const Services = () => {
	return (
		<div className="page">
			<h2 className="text-[38px] font-bold leading-tight text-brand">My Services</h2>
			<p className="mt-3 mb-12 max-w-[48ch] text-[17px] leading-relaxed text-stone-600">
				What I can take on for your team, from the interface to the API behind it.
			</p>
			<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
				{services.map((service, index) => (
					<div
						key={index}
						className="group bg-white p-6 rounded-[10px] shadow-md w-full cursor-pointer transition-all duration-[400ms] hover:-translate-y-0.5 hover:bg-brand-light"
					>
						<div className="flex text-[2rem] text-brand-light mb-4 transition-colors duration-[400ms] group-hover:text-white">
							{service.icon}
						</div>
						<h3 className="flex min-h-[2.6em] items-center leading-[1.3] text-[13px] font-medium tracking-[3px] uppercase text-black">
							{service.title}
						</h3>
						<hr className="my-4 bg-brand border-none h-[2px] w-[15%] transition-colors duration-[400ms] group-hover:bg-white" />
						<p className="text-black/70 group-hover:text-white/90">
							{service.description}
						</p>
					</div>
				))}
			</div>
		</div>
	);
};

export default Services;
