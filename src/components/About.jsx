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

	return (
		<div className="flex items-start justify-center flex-col-reverse md:flex-row mt-8 md:mt-0">
			{/* Profile image */}
			<div className="w-full md:w-1/2 flex justify-end">
				<img
					src={images[currentImage]}
					alt="king"
					className="w-full md:w-[70%] h-full object-cover transition-all duration-700"
				/>
			</div>

			{/* About text */}
			<div className="w-full md:w-1/2 px-4 md:px-4">
				<h1 className="text-[26px] my-4 text-brand font-bold">About me</h1>
				<p className="text-gray-500 text-base w-full md:w-[90%]">
					Software engineer with 2+ years shipping production React, Next.js
					and React Native apps for 6 clients in fintech, hospitality and
					compliance, now building Python/Django backend services at AFEX. I
					build the web app, the admin dashboard, the mobile app and the API
					behind them.
				</p>

				<div className="grid mt-4 mb-4 gap-y-4" style={{ gridTemplateColumns: "auto 1fr" }}>
					<label className="font-bold text-brand">Name:</label>
					<span className="ml-4 w-[90%]">Olaniyan Damilare Ridwan</span>
					<label className="font-bold text-brand">Email:</label>
					<span className="ml-4 w-[90%]">damyridwan@gmail.com</span>
					<label className="font-bold text-brand">Phone:</label>
					<span className="ml-4 w-[90%]">+234 703 314 9596</span>
					<label className="font-bold text-brand">Location:</label>
					<span className="ml-4 w-[90%]">Ibadan, Nigeria (open to remote)</span>
					<label className="font-bold text-brand">LinkedIn:</label>
					<a
						href="https://www.linkedin.com/in/damilare-olaniyan-a41886271"
						target="_blank"
						rel="noopener noreferrer"
						className="ml-4 w-[90%] text-brand-light hover:text-black"
					>
						damilare-olaniyan
					</a>
					<label className="font-bold text-brand">Interests:</label>
					<span className="ml-4 w-[90%]">Coding, Problem-Solving, AI and Machine Learning.</span>
					<label className="font-bold text-brand">Hobbies:</label>
					<span className="ml-4 w-[90%]">Exploring new programming languages, playing chess.</span>
				</div>


				<DownloadButton />
			</div>
		</div>
	);
};

export default About;