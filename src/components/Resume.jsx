import { useState, useEffect } from "react";
import Education from "./Education";
import Experience from "./Experience";
import Skills from "../Skills";

export const Resume = () => {
	const [activeSection, setActiveSection] = useState("");

	useEffect(() => {
		const handleScroll = () => {
			const sections = document.querySelectorAll(".resume-content section");
			let currentSection = "";
			sections.forEach((section) => {
				const sectionTop = section.offsetTop;
				const sectionHeight = section.offsetHeight;
				if (
					window.scrollY >= sectionTop - 60 &&
					window.scrollY < sectionTop + sectionHeight - 60
				) {
					currentSection = section.getAttribute("id");
				}
			});
			setActiveSection(currentSection);
		};
		window.addEventListener("scroll", handleScroll);
		handleScroll();
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToSection = (id) => {
		document.getElementById(id).scrollIntoView({ behavior: "smooth" });
	};

	return (
		<div className="page flex flex-col md:flex-row md:gap-12">
			{/* Side Nav */}
			<nav
				aria-label="Resume sections"
				className="flex shrink-0 flex-row gap-6 overflow-x-auto border-b border-stone-200 py-4 md:sticky md:top-[calc(10vh+3rem)] md:w-[160px] md:flex-col md:gap-1 md:self-start md:border-b-0 md:border-l md:py-0"
			>
				{["education", "experience", "skill"].map((sec) => (
					<a
						key={sec}
						href={`#${sec}`}
						className={`-ml-px block whitespace-nowrap py-1.5 font-semibold capitalize transition-colors duration-200 md:border-l-2 md:pl-4 ${
							activeSection === sec
								? "border-brand text-brand"
								: "border-transparent text-stone-500 hover:text-stone-900"
						}`}
						onClick={() => scrollToSection(sec)}
					>
						{sec.charAt(0).toUpperCase() + sec.slice(1)}
					</a>
				))}
			</nav>

			{/* Resume content */}
			<div className="min-w-0 flex-1 resume-content">
				<section id="education" className="py-12 md:pt-0 border-b border-stone-200">
					<h2 className="text-brand mb-6 font-bold text-xl">Education</h2>
					<Education />
				</section>
				<section id="experience" className="py-12 border-b border-stone-200">
					<h2 className="text-brand mb-6 font-bold text-xl">Experience</h2>
					<Experience />
				</section>
				<section id="skill" className="pt-12">
					<h2 className="text-brand mb-6 font-bold text-xl">Skill</h2>
					<Skills />
				</section>
			</div>
		</div>
	);
};
