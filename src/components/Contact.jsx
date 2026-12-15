import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

const EMAIL = "damyridwan@gmail.com";

const channels = [
	{ label: "Phone", value: "+234 703 314 9596", href: "tel:+2347033149596" },
	{
		label: "LinkedIn",
		value: "damilare-olaniyan",
		href: "https://www.linkedin.com/in/damilare-olaniyan-a41886271",
		external: true,
	},
	{ label: "GitHub", value: "kingdamie", href: "https://github.com/kingdamie", external: true },
	{
		label: "CV",
		value: "Download CV (PDF)",
		href: "/Olaniyan_Damilare_CV.pdf",
		download: "Olaniyan_Damilare_CV.pdf",
	},
];

const focusRing =
	"focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";

const Contact = () => {
	const [copied, setCopied] = useState(false);

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			window.location.href = `mailto:${EMAIL}`;
		}
	};

	return (
		<div className="page grid gap-14 lg:grid-cols-12 lg:gap-16">
			<div className="lg:col-span-7">
				<h2 className="text-[38px] font-bold leading-tight text-brand">Contact me</h2>
				<p className="mt-3 max-w-[48ch] text-[17px] leading-relaxed text-stone-600">
					Open to frontend and product work, remote or in Ibadan. Email is the quickest way to
					reach me.
				</p>

				<div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
					<a
						href={`mailto:${EMAIL}`}
						className={`break-all rounded-sm border-b-2 border-brand pb-1 text-[26px] font-semibold leading-tight tracking-[-0.01em] text-stone-900 transition-colors hover:text-brand sm:text-[34px] ${focusRing}`}
					>
						{EMAIL}
					</a>
					<button
						type="button"
						onClick={copyEmail}
						className={`cursor-pointer rounded-full border border-stone-300 px-4 py-2 text-[14px] font-semibold text-stone-700 transition-colors hover:border-stone-900 hover:text-stone-900 ${focusRing}`}
					>
						<span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
					</button>
				</div>
			</div>

			<ul className="self-end border-b border-stone-200 lg:col-span-5">
				{channels.map((c) => (
					<li key={c.label}>
						<a
							href={c.href}
							{...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
							{...(c.download ? { download: c.download } : {})}
							className={`group flex items-center justify-between gap-6 border-t border-stone-200 py-4 text-[15px] ${focusRing}`}
						>
							<span className="text-stone-500">{c.label}</span>
							<span className="flex items-center gap-3 font-medium text-stone-900 transition-colors group-hover:text-brand">
								{c.value}
								<FaArrowRight
									size={11}
									aria-hidden="true"
									className="text-stone-400 transition-transform duration-300 group-hover:text-brand motion-safe:group-hover:translate-x-1"
								/>
							</span>
						</a>
					</li>
				))}
			</ul>
		</div>
	);
};

export default Contact;
