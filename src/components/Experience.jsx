import PropTypes from "prop-types";
import { FaBriefcase } from "react-icons/fa";

const ExperienceItem = ({ icon, year, position, companyName, points }) => {
	return (
		<div className="flex items-start gap-6 mb-8 border-b border-gray-200 pb-8 mt-4">
			<div className="bg-brand p-3 rounded-full flex-shrink-0">{icon}</div>
			<div className="flex flex-col gap-3">
				<div className="text-brand font-bold">{year}</div>
				<div className="font-bold text-2xl max-sm:text-sm">{position}</div>
				<div className="font-bold max-sm:text-base">{companyName}</div>
				<ul className="list-disc pl-5 space-y-1.5 text-[#333] max-sm:text-xs">
					{points.map((point, i) => (
						<li key={i}>{point}</li>
					))}
				</ul>
			</div>
		</div>
	);
};

ExperienceItem.propTypes = {
	icon: PropTypes.element.isRequired,
	year: PropTypes.string.isRequired,
	position: PropTypes.string.isRequired,
	companyName: PropTypes.string.isRequired,
	points: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const experiences = [
	{
		year: "June 2026 - Present",
		position: "Backend Developer Intern",
		companyName: "AFEX · On-site",
		points: [
			"Integrated 2 third-party financial APIs (payments and accounting) into Python/Django backend services, working from their official documentation.",
			"Built class-based Django views that structure how backend applications handle and validate API requests.",
		],
	},
	{
		year: "May 2026 - October 2026",
		position: "Frontend Developer (Contract)",
		companyName: "Conzo Africa · Remote",
		points: [
			"Built the Next.js admin dashboard that runs 3,000+ users and their trades and wallet transactions, with search, filters and role-based access.",
			"Shipped 19 pages on conzo.africa in Next.js, including 11 SEO landing pages for Nigerian crypto and gift-card searches and 3 policy pages.",
			"Hand-coded 3 transactional email templates (sign-up, verification, transaction alerts) that render responsively across major email clients.",
			"Wired 3 REST API areas (auth, transactions, metrics) into the dashboard.",
		],
	},
	{
		year: "June 2026 - September 2026",
		position: "Mobile Developer (Contract)",
		companyName: "Eskedigo · Remote",
		points: [
			"Built a React Native (Expo, TypeScript) booking flow covering 5 reservation categories on the backend reservation API.",
			"Built QR Scan & Pay and in-app payment screens for the reservations app.",
			"Unblocked iOS dev builds in half a day by fixing native build and asset-bundling errors.",
		],
	},
	{
		year: "December 2025 - May 2026",
		position: "Frontend Developer (Contract)",
		companyName: "Complier · Remote",
		points: [
			"Built compliance-tracking, document and workflow screens in Next.js with WebSockets for an SME compliance platform, as 1 of a 2-person frontend team.",
		],
	},
	{
		year: "June 2025 - August 2025",
		position: "Software Developer (Contract)",
		companyName: "Southern Atlantic Hotels & Apartments",
		points: [
			"Took a Next.js booking platform with payments and live room availability from contract start to live in 3 months.",
			"Designed the UI and built it, connecting bookings to payment and third-party services through REST APIs.",
		],
	},
	{
		year: "November 2024 - August 2025",
		position: "Mobile & Web Developer Intern (Part-time)",
		companyName: "Sendrail",
		points: [
			"Shipped 2 React Native apps to production in TypeScript, including Lobor.co for driver applications and vehicle investment.",
			"Traced and fixed REST API integration bugs with senior engineers, cutting user-reported issues.",
		],
	},
	{
		year: "December 2024 - February 2025",
		position: "Frontend Developer (Contract)",
		companyName: "IntelliSense Vivid Technologies",
		points: [
			"Cut dashboard load time by ~20% by restructuring state and API calls in a React school-management system.",
			"Built 15+ reusable components for enrollment, dashboards and academic charts.",
		],
	},
	{
		year: "July 2024 - September 2024",
		position: "Web Developer (Contract)",
		companyName: "Bridge Technology Development",
		points: [
			"Built the Hesapro marketplace frontend listing 3 game catalogues (Fortnite, Valorant and Steam), with paginated REST listings and sign-in.",
		],
	},
];

const Experience = () => {
	return (
		<>
			{experiences.map((exp) => (
				<ExperienceItem
					key={`${exp.companyName}-${exp.year}`}
					icon={<FaBriefcase size={30} color="white" />}
					{...exp}
				/>
			))}
		</>
	);
};

export default Experience;
