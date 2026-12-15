const skillGroups = [
	{
		title: "Frontend",
		skills: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3", "Responsive design"],
	},
	{
		title: "Mobile",
		skills: ["React Native", "Expo", "iOS and Android builds"],
	},
	{
		title: "APIs & Backend",
		skills: ["REST APIs", "Python", "Django", "Django REST Framework", "Node.js", "Express.js", "PHP", "MySQL", "MongoDB", "Payment API integration"],
	},
	{
		title: "Tools",
		skills: ["Git", "GitHub", "Vercel", "Render", "Firebase", "Figma", "Postman"],
	},
];

const Skills = () => {
	return (
		<div className="grid gap-6 md:grid-cols-2">
			{skillGroups.map((group) => (
				<div key={group.title} className="bg-white rounded-lg p-5 shadow-md">
					<h3 className="mb-4 text-lg font-bold text-brand">{group.title}</h3>
					<ul className="flex flex-wrap gap-2">
						{group.skills.map((skill) => (
							<li
								key={skill}
								className="rounded-full border border-brand-light/40 bg-[#fdf3e6] px-3 py-1 text-sm font-medium text-[#333]"
							>
								{skill}
							</li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
};

export default Skills;
