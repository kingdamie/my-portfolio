import { useState, useEffect } from "react";
import king from "../assets/king.jpg";
import damie from '../assets/kingdamie.jpeg';
import DownloadButton from "./ui/DownloadButton";

const About = () => {
	const images = [king, damie]; // Add more images here if needed
	const [currentImage, setCurrentImage] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentImage((prev) => (prev + 1) % images.length);
		}, 60000); // Change image every 60 seconds

		return () => clearInterval(interval); // Cleanup on unmount
	}, []);

	const facts = [
		["Name", "Olaniyan Damilare Ridwan"],
		["Email", <a key="e" href="mailto:damyridwan@gmail.com" className="hover:text-brand">damyridwan@gmail.com</a>],
		["Phone", <a key="p" href="tel:+2347033149596" className="hover:text-brand">+234 703 314 9596</a>],
		["Location", "Ibadan, Nigeria (open to remote)"],
		[
			"LinkedIn",
			<a
				key="l"
				href="https://www.linkedin.com/in/damilare-olaniyan-a41886271"
				target="_blank"
				rel="noopener noreferrer"
				className="hover:text-brand"
			>
				damilare-olaniyan
			</a>,
		],
		["Interests", "Coding, problem-solving, AI and machine learning"],
		["Hobbies", "Exploring new programming languages, playing chess"],
	];

	return (
		<div className="page grid items-start gap-12 md:grid-cols-12 md:gap-16">
			{/* Profile image */}
			<div className="md:col-span-5">
				<img
					src={images[currentImage]}
					alt="Olaniyan Damilare"
					className="aspect-[4/5] w-full rounded-lg object-cover object-top transition-all duration-700"
				/>
			</div>

			{/* About text */}
			<div className="md:col-span-7">
				<h2 className="text-[38px] font-bold leading-tight text-brand">About me</h2>
				<p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-stone-600">
					Software engineer with 2+ years shipping production React, Next.js
					and React Native apps for 6 clients in fintech, hospitality and
					compliance, now building Python/Django backend services at AFEX. I
					build the web app, the admin dashboard, the mobile app and the API
					behind them.
				</p>

				<dl className="mt-8 grid grid-cols-[max-content_1fr] gap-x-8 gap-y-3 border-t border-stone-200 pt-6 text-[15px]">
					{facts.map(([label, value]) => (
						<div key={label} className="contents">
							<dt className="text-stone-500">{label}</dt>
							<dd className="text-stone-800">{value}</dd>
						</div>
					))}
				</dl>

				<DownloadButton />
			</div>
		</div>
	);
};

export default About;