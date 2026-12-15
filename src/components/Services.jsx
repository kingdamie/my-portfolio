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
		<>
			<h2 className="my-8 text-[38px] text-brand font-bold">My Services</h2>
			<p className="my-2 mb-4">Your Vision, Coded to Perfection</p>
			<div className="flex flex-wrap justify-center gap-8">
				{services.map((service, index) => (
					<div
						key={index}
						className="group bg-white p-6 rounded-[10px] shadow-md w-[300px] cursor-pointer transition-all duration-[400ms] hover:-translate-y-0.5 hover:bg-brand-light"
					>
						<div className="text-[2rem] text-brand-light mb-4 transition-colors duration-[400ms] group-hover:text-white">
							{service.icon}
						</div>
						<h3 className="leading-[1.3] text-[13px] font-medium tracking-[3px] uppercase text-black">
							{service.title}
						</h3>
						<hr className="my-4 mx-auto bg-brand border-none h-[2px] w-[15%] transition-colors duration-[400ms] group-hover:bg-white" />
						<p className="text-black/70 group-hover:text-white/90">
							{service.description}
						</p>
					</div>
				))}
			</div>
		</>
	);
};

export default Services;
