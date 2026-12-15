import "./App.css";
import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Home } from "./components/Home";
import About from "./components/About";
import { Resume } from "./components/Resume";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Project from "./components/Project";
import Loader from "./components/Loader";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		AOS.init({ duration: 2000 });
		const timer = setTimeout(() => {
			setLoading(false);
		}, 3000);
		return () => clearTimeout(timer);
	}, []);

	if (loading) {
		return <Loader />;
	}

	return (
		<>
			<Header />

			{/* Home */}
			<section
				id="home"
				className="h-[90vh] w-full flex items-center justify-center flex-col gap-4"
				style={{ background: "linear-gradient(to right, #fad390 50%, whitesmoke  50%)" }}
				data-aos="fade-up"
			>
				<Home />
			</section>

			{/* About */}
			<section id="about" className="py-24 md:py-32">
				<About />
			</section>

			{/* Resume */}
			<section id="resume">
				<Resume />
			</section>

			{/* Services */}
			<section
				id="services"
				className="py-24 md:py-32"
			>
				<Services />
			</section>

			{/* Projects */}
			<section
				id="projects"
				className="py-24 md:py-32"
			>
				<Project />
			</section>

			{/* Contact */}
			<section
				id="contact"
				className="py-24 md:py-32"
			>
				<Contact />
			</section>

			<Footer />
		</>
	);
}

export default App;
