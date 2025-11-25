import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioData } from './hooks/usePortfolioData';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
	const { skills, projects, experience, error } = usePortfolioData();
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [selectedProject, setSelectedProject] = useState(null);
	const [formData, setFormData] = useState({ name: '', email: '', message: '' });

	const heroRef = useRef(null);
	const textRef = useRef(null);
	const skillsRef = useRef(null);
	const experienceRef = useRef(null);
	const projectsRef = useRef(null);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	useEffect(() => {
		if (textRef.current) {
			gsap.from(textRef.current.children, {
				y: 100,
				opacity: 0,
				duration: 1,
				stagger: 0.2,
				ease: 'power3.out',
			});
		}

		if (heroRef.current) {
			const elements = heroRef.current.querySelectorAll('.animate-element');
			gsap.from(elements, {
				y: 50,
				opacity: 0,
				duration: 1,
				stagger: 0.15,
				delay: 0.8,
				ease: 'power3.out',
			});
		}
	}, []);


	useEffect(() => {
		if (skillsRef.current && skills.length > 0) {
			gsap.from(skillsRef.current.querySelectorAll('.skill-card'), {
				scrollTrigger: {
					trigger: skillsRef.current,
					start: 'top 80%',
					end: 'bottom 20%',
					toggleActions: 'play none none reverse',
				},
				y: 80,
				opacity: 0,
				duration: 0.8,
				stagger: 0.1,
				ease: 'power3.out',
			});
		}
	}, [skills]);

	useEffect(() => {
		if (experienceRef.current && experience.length > 0) {
			gsap.from(experienceRef.current.querySelectorAll('.experience-card'), {
				scrollTrigger: {
					trigger: experienceRef.current,
					start: 'top 80%',
					end: 'bottom 20%',
					toggleActions: 'play none none reverse',
				},
				x: -100,
				opacity: 0,
				duration: 0.8,
				stagger: 0.2,
				ease: 'power3.out',
			});
		}
	}, [experience]);

	useEffect(() => {
		if (projectsRef.current && projects.length > 0) {
			gsap.from(projectsRef.current.querySelectorAll('.project-card'), {
				scrollTrigger: {
					trigger: projectsRef.current,
					start: 'top 80%',
					end: 'bottom 20%',
					toggleActions: 'play none none reverse',
				},
				y: 100,
				opacity: 0,
				duration: 0.8,
				stagger: 0.15,
				ease: 'power3.out',
			});
		}
	}, [projects]);


	const getProfiencyColor = (profiency) => {
		if (profiency >= 4) return 'from-green-500 to-emerald-500';
		if (profiency >= 3) return 'from-primary to-secondary';
		return 'from-yellow-500 to-orange-500';
	};

	const getProfiencyLabel = (profiency) => {
		if (profiency === 5) return 'Expert';
		if (profiency === 4) return 'Advanced';
		if (profiency === 3) return 'Intermediate';
		if (profiency === 2) return 'Basic';
		return 'Beginner';
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		alert('Form submitted! (Note: This is a demo - no actual submission)');
	};

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const navLinks = [
		{ name: 'Home', href: '#home' },
		{ name: 'About', href: '#about' },
		{ name: 'Skills', href: '#skills' },
		{ name: 'Experience', href: '#experience' },
		{ name: 'Projects', href: '#projects' },
		{ name: 'Contact', href: '#contact' },
	];

	const socialLinks = [
		{
			name: 'LinkedIn',
			icon: (
				<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
					<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
				</svg>
			),
			url: '#',
		},
		{
			name: 'GitHub',
			icon: (
				<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
					<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
				</svg>
			),
			url: '#',
		},
		{
			name: 'Twitter',
			icon: (
				<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
					<path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
				</svg>
			),
			url: '#',
		},
		{
			name: 'Email',
			icon: (
				<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
					/>
				</svg>
			),
			url: 'mailto:your.email@example.com',
		},
	];

	if (error) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-darker">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-red-500 mb-4">Error Loading Data</h2>
					<p className="text-gray-400">{error}</p>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen">
			{/* Navbar */}
			<motion.nav
				className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
						? 'bg-dark/90 backdrop-blur-md shadow-lg shadow-primary/10'
						: 'bg-transparent'
					}`}
				initial={{ y: -100 }}
				animate={{ y: 0 }}
				transition={{ duration: 0.5 }}
			>
				<div className="container mx-auto px-6 py-4">
					<div className="flex items-center justify-between">
						<motion.a
							href="#home"
							className="text-2xl font-bold text-gradient"
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
						>
							Portfolio
						</motion.a>

						<div className="hidden md:flex items-center gap-8">
							{navLinks.map((link, index) => (
								<motion.a
									key={index}
									href={link.href}
									className="text-gray-300 hover:text-primary transition-colors font-medium"
									whileHover={{ y: -2 }}
									whileTap={{ scale: 0.95 }}
								>
									{link.name}
								</motion.a>
							))}
							<motion.a
								href="#contact"
								className="px-6 py-2 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300"
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
							>
								Hire Me
							</motion.a>
						</div>

						<button
							className="md:hidden text-white"
							onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
						>
							<svg
								className="w-6 h-6"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								{isMobileMenuOpen ? (
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M6 18L18 6M6 6l12 12"
									/>
								) : (
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M4 6h16M4 12h16M4 18h16"
									/>
								)}
							</svg>
						</button>
					</div>

					<AnimatePresence>
						{isMobileMenuOpen && (
							<motion.div
								className="md:hidden pt-4 pb-2"
								initial={{ height: 0, opacity: 0 }}
								animate={{ height: 'auto', opacity: 1 }}
								exit={{ height: 0, opacity: 0 }}
								transition={{ duration: 0.3 }}
							>
								<div className="flex flex-col gap-4">
									{navLinks.map((link, index) => (
										<motion.a
											key={index}
											href={link.href}
											className="text-gray-300 hover:text-primary transition-colors font-medium py-2"
											initial={{ x: -20, opacity: 0 }}
											animate={{ x: 0, opacity: 1 }}
											transition={{ delay: index * 0.1 }}
											onClick={(e) => {
												e.preventDefault();
												setIsMobileMenuOpen(false);
												setTimeout(() => {
													const element = document.querySelector(link.href);
													if (element) {
														element.scrollIntoView({ behavior: 'smooth', block: 'start' });
													}
												}, 300);
											}}
										>
											{link.name}
										</motion.a>
									))}
									<motion.a
										href="#contact"
										className="px-6 py-2 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold text-center"
										initial={{ x: -20, opacity: 0 }}
										animate={{ x: 0, opacity: 1 }}
										transition={{ delay: navLinks.length * 0.1 }}
										onClick={(e) => {
											e.preventDefault();
											setIsMobileMenuOpen(false);
											setTimeout(() => {
												const element = document.querySelector('#contact');
												if (element) {
													element.scrollIntoView({ behavior: 'smooth', block: 'start' });
												}
											}, 300);
										}}
									>
										Hire Me
									</motion.a>
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</motion.nav>

			{/* Hero Section */}
			<section
				id="home"
				ref={heroRef}
				className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-darker via-dark to-darker"
			>
				<div className="absolute inset-0 overflow-hidden">
					{[...Array(50)].map((_, i) => (
						<motion.div
							key={i}
							className="absolute bg-primary/10 rounded-full"
							style={{
								width: Math.random() * 300 + 50,
								height: Math.random() * 300 + 50,
								left: `${Math.random() * 100}%`,
								top: `${Math.random() * 100}%`,
								filter: 'blur(40px)',
							}}
							animate={{
								x: [0, Math.random() * 100 - 50],
								y: [0, Math.random() * 100 - 50],
								scale: [1, 1.2, 1],
							}}
							transition={{
								duration: Math.random() * 10 + 10,
								repeat: Infinity,
								repeatType: 'reverse',
							}}
						/>
					))}
				</div>

				<div className="relative z-10 container mx-auto px-6 text-center">
					<h1 ref={textRef} className="text-6xl md:text-8xl font-bold mb-6">
						<div className="overflow-hidden">
							<span className="inline-block text-gradient">Hello, I'm</span>
						</div>
						<div className="overflow-hidden">
							<span className="inline-block mt-2">Your Name</span>
						</div>
					</h1>

					<motion.p
						className="animate-element text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
					>
						Product Manager | Problem Solver | Innovation Driver
					</motion.p>

					<motion.div
						className="animate-element flex flex-wrap gap-4 justify-center mb-12"
						whileHover={{ scale: 1.02 }}
					>
						<a
							href="#projects"
							className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold hover:shadow-xl hover:shadow-primary/50 transition-all duration-300"
						>
							View My Work
						</a>
						<a
							href="#contact"
							className="px-8 py-4 border-2 border-primary rounded-full text-white font-semibold hover:bg-primary/10 transition-all duration-300"
						>
							Get In Touch
						</a>
					</motion.div>

					<motion.div
						className="animate-element"
						animate={{ y: [0, 15, 0] }}
						transition={{ duration: 2, repeat: Infinity }}
					>
						<svg
							className="w-8 h-8 mx-auto text-white"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M19 14l-7 7m0 0l-7-7m7 7V3"
							/>
						</svg>
					</motion.div>
				</div>
			</section>

			{/* About Section */}
			<section
				id="about"
				className="py-24 px-6 bg-gradient-to-b from-darker to-dark"
			>
				<div className="container mx-auto max-w-6xl">
					<h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-gradient">
						About Me
					</h2>

					<div className="grid md:grid-cols-2 gap-12 items-center">
						<motion.div
							initial={{ opacity: 0, x: -50 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
							whileHover={{ scale: 1.02 }}
						>
							<div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl overflow-hidden backdrop-blur-sm border border-primary/20">
								<img
									src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600"
									alt="Profile"
									className="w-full h-full object-cover"
									onError={(e) => {
										e.target.style.display = 'none';
										e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-8xl">👤</div>';
									}}
								/>
							</div>
						</motion.div>

						<div className="space-y-6">
							<motion.p
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: 0.2 }}
								className="text-lg text-gray-300 leading-relaxed"
							>
								I'm a passionate <span className="text-primary font-semibold">Product Manager</span> with
								a track record of delivering innovative solutions that solve real-world problems.
								My approach combines user-centric thinking with data-driven decision making.
							</motion.p>

							<motion.p
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: 0.4 }}
								className="text-lg text-gray-300 leading-relaxed"
							>
								With expertise in agile methodologies, user research, and product strategy,
								I thrive on turning complex challenges into elegant, scalable products that
								users love.
							</motion.p>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: 0.6 }}
								className="grid grid-cols-2 gap-4 pt-6"
							>
								{[
									{ label: 'Experience', value: '5+ Years' },
									{ label: 'Projects', value: '20+ Completed' },
									{ label: 'Methodologies', value: 'Agile & Lean' },
									{ label: 'Focus', value: 'User-Centric' },
								].map((stat, index) => (
									<motion.div
										key={index}
										className="p-4 bg-dark/50 rounded-xl border border-primary/20 backdrop-blur-sm"
										whileHover={{ y: -5, borderColor: 'rgba(14, 165, 233, 0.5)' }}
										transition={{ duration: 0.2 }}
									>
										<div className="text-primary text-2xl font-bold">{stat.value}</div>
										<div className="text-gray-400 text-sm">{stat.label}</div>
									</motion.div>
								))}
							</motion.div>
						</div>
					</div>
				</div>
			</section>

			{/* Skills Section */}
			<section
				id="skills"
				ref={skillsRef}
				className="py-24 px-6 bg-gradient-to-b from-dark to-darker relative overflow-hidden"
			>
				<div className="absolute inset-0 opacity-5">
					<div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full filter blur-3xl"></div>
					<div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full filter blur-3xl"></div>
				</div>

				<div className="container mx-auto max-w-6xl relative z-10">
					<motion.h2
						className="text-5xl md:text-6xl font-bold text-center mb-6 text-gradient"
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
					>
						Skills & Expertise
					</motion.h2>

					<motion.p
						className="text-center text-gray-400 mb-16 text-lg"
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
					>
						Technologies and methodologies I work with
					</motion.p>

					{skills.length === 0 ? (
						<div className="text-center text-gray-400 py-12">Loading skills...</div>
					) : (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{skills.map((skill, index) => (
								<motion.div
									key={skill._id}
									className="skill-card group"
									whileHover={{ y: -8 }}
									transition={{ duration: 0.3 }}
								>
									<div className="bg-dark/80 backdrop-bl
									ur-sm p-6 rounded-xl border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20">
										<div className="flex justify-between items-start mb-4">
											<h3 className="text-xl font-semibold text-white group-hover:text-primary transition-colors">
												{skill.skill_name}
											</h3>
											<span className="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full">
												{getProfiencyLabel(skill.profiency)}
											</span>
										</div>

										<div className="space-y-2">
											<div className="flex justify-between text-sm">
												<span className="text-gray-400">Proficiency</span>
												<span className="text-primary font-semibold">
													{skill.profiency}/5
												</span>
											</div>
											<div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
												<motion.div
													className={`absolute inset-y-0 left-0 bg-gradient-to-r ${getProfiencyColor(
														skill.profiency
													)} rounded-full`}
													initial={{ width: 0 }}
													whileInView={{ width: `${(skill.profiency / 5) * 100}%` }}
													viewport={{ once: true }}
													transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
												/>
											</div>
										</div>

										<div className="mt-4 flex gap-1">
											{[...Array(5)].map((_, i) => (
												<motion.div
													key={i}
													className={`flex-1 h-1 rounded-full ${i < skill.profiency
															? 'bg-gradient-to-r ' + getProfiencyColor(skill.profiency)
															: 'bg-gray-800'
														}`}
													initial={{ scaleX: 0 }}
													whileInView={{ scaleX: 1 }}
													viewport={{ once: true }}
													transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
												/>
											))}
										</div>
									</div>
								</motion.div>
							))}
						</div>
					)}
				</div>
			</section>

			{/* Experience Section */}
			<section
				id="experience"
				ref={experienceRef}
				className="py-24 px-6 bg-gradient-to-b from-darker to-dark relative overflow-hidden"
			>
				<div className="absolute inset-0 opacity-5">
					<div className="absolute top-1/3 left-1/3 w-96 h-96 bg-secondary rounded-full filter blur-3xl"></div>
				</div>

				<div className="container mx-auto max-w-6xl relative z-10">
					<motion.h2
						className="text-5xl md:text-6xl font-bold text-center mb-6 text-gradient"
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
					>
						Work Experience
					</motion.h2>

					<motion.p
						className="text-center text-gray-400 mb-16 text-lg"
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
					>
						My professional journey and accomplishments
					</motion.p>

					{experience.length === 0 ? (
						<div className="text-center text-gray-400 py-12">Loading experience...</div>
					) : (
						<div className="space-y-8">
							{experience.map((exp, index) => (
								<motion.div
									key={exp._id}
									className="experience-card"
									whileHover={{ x: 10 }}
									transition={{ duration: 0.3 }}
								>
									<div className="bg-dark/80 backdrop-blur-sm p-8 rounded-xl border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20">
										<div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
											<div className="flex-1">
												<h3 className="text-2xl font-bold text-white mb-2">{exp.position}</h3>
												<p className="text-primary text-lg font-semibold">{exp.company}</p>
											</div>
											<div className="mt-4 md:mt-0 md:text-right">
												<p className="text-gray-400 font-medium">{exp.duration}</p>
												<p className="text-gray-500 text-sm">{exp.location}</p>
											</div>
										</div>

										<p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>

										<div className="space-y-2">
											<h4 className="text-sm font-semibold text-primary uppercase tracking-wide">
												Key Achievements
											</h4>
											<ul className="space-y-2">
												{exp.achievements.map((achievement, idx) => (
													<li key={idx} className="flex items-start gap-3">
														<svg
															className="w-5 h-5 text-primary mt-0.5 flex-shrink-0"
															fill="currentColor"
															viewBox="0 0 20 20"
														>
															<path
																fillRule="evenodd"
																d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
																clipRule="evenodd"
															/>
														</svg>
														<span className="text-gray-400">{achievement}</span>
													</li>
												))}
											</ul>
										</div>
									</div>
								</motion.div>
							))}
						</div>
					)}
				</div>
			</section>

			{/* Projects Section */}
			<section
				id="projects"
				ref={projectsRef}
				className="py-24 px-6 bg-gradient-to-b from-dark to-darker relative overflow-hidden"
			>
				<div className="absolute inset-0 opacity-5">
					<div className="absolute top-1/3 right-1/3 w-96 h-96 bg-secondary rounded-full filter blur-3xl"></div>
				</div>

				<div className="container mx-auto max-w-7xl relative z-10">
					<motion.h2
						className="text-5xl md:text-6xl font-bold text-center mb-6 text-gradient"
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
					>
						Featured Projects
					</motion.h2>

					<motion.p
						className="text-center text-gray-400 mb-16 text-lg"
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
					>
						Showcasing my best work and achievements
					</motion.p>

					{projects.length === 0 ? (
						<div className="text-center text-gray-400 py-12">Loading projects...</div>
					) : (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
							{projects.map((project) => (
								<motion.div
									key={project._id}
									className="project-card group cursor-pointer"
									whileHover={{ y: -10 }}
									transition={{ duration: 0.3 }}
									onClick={() => setSelectedProject(project)}
								>
									<div className="bg-dark/80 backdrop-blur-sm rounded-xl overflow-hidden border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20">
										<div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
											<img
												src={project.project_img}
												alt={project.project_name}
												className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
												onError={(e) => {
													e.target.src =
														'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600';
												}}
											/>
											<div className="absolute inset-0 bg-gradient-to-t from-dark/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
												<span className="text-white font-semibold">View Details</span>
											</div>
										</div>

										<div className="p-6">
											<div className="flex justify-between items-start mb-3">
												<h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
													{project.project_name}
												</h3>
												<span className="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full capitalize">
													{project.project_type}
												</span>
											</div>

											<p className="text-gray-400 text-sm mb-4 line-clamp-2">
												{project.project_desc}
											</p>

											<div className="flex flex-wrap gap-2 mb-4">
												{project.technologies_used.slice(0, 3).map((tech, index) => (
													<span
														key={index}
														className="px-3 py-1 bg-secondary/20 text-secondary text-xs rounded-full"
													>
														{tech}
													</span>
												))}
												{project.technologies_used.length > 3 && (
													<span className="px-3 py-1 bg-gray-800 text-gray-400 text-xs rounded-full">
														+{project.technologies_used.length - 3}
													</span>
												)}
											</div>

											<div className="flex gap-3">
												{project.live_url && (
													<a
														href={project.live_url}
														target="_blank"
														rel="noopener noreferrer"
														className="flex-1 text-center py-2 bg-primary/20 hover:bg-primary text-primary hover:text-white rounded-lg transition-all duration-300 text-sm font-semibold"
														onClick={(e) => e.stopPropagation()}
													>
														Live Demo
													</a>
												)}
												{project.github_url && (
													<a
														href={project.github_url}
														target="_blank"
														rel="noopener noreferrer"
														className="flex-1 text-center py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-all duration-300 text-sm font-semibold"
														onClick={(e) => e.stopPropagation()}
													>
														GitHub
													</a>
												)}
											</div>
										</div>
									</div>
								</motion.div>
							))}
						</div>
					)}
				</div>

				<AnimatePresence>
					{selectedProject && (
						<motion.div
							className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={() => setSelectedProject(null)}
						>
							<motion.div
								className="bg-dark rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-primary/30"
								initial={{ scale: 0.9, y: 50 }}
								animate={{ scale: 1, y: 0 }}
								exit={{ scale: 0.9, y: 50 }}
								onClick={(e) => e.stopPropagation()}
							>
								<div className="relative h-80 overflow-hidden">
									<img
										src={selectedProject.project_img}
										alt={selectedProject.project_name}
										className="w-full h-full object-cover"
										onError={(e) => {
											e.target.src =
												'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600';
										}}
									/>
									<button
										className="absolute top-4 right-4 w-10 h-10 bg-dark/90 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
										onClick={() => setSelectedProject(null)}
									>
										<svg
											className="w-6 h-6 text-white"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M6 18L18 6M6 6l12 12"
											/>
										</svg>
									</button>
								</div>

								<div className="p-8">
									<div className="flex justify-between items-start mb-4">
										<h2 className="text-3xl font-bold text-white">
											{selectedProject.project_name}
										</h2>
										<span className="px-4 py-2 bg-primary/20 text-primary text-sm font-semibold rounded-full capitalize">
											{selectedProject.project_type}
										</span>
									</div>

									<p className="text-gray-300 mb-6 leading-relaxed">
										{selectedProject.project_desc}
									</p>

									<div className="mb-6">
										<h3 className="text-xl font-semibold text-primary mb-3">
											Technologies Used
										</h3>
										<div className="flex flex-wrap gap-2">
											{selectedProject.technologies_used.map((tech, index) => (
												<span
													key={index}
													className="px-4 py-2 bg-secondary/20 text-secondary rounded-full"
												>
													{tech}
												</span>
											))}
										</div>
									</div>

									{selectedProject.project_modules.length > 0 &&
										selectedProject.project_modules[0] !== 'NA' && (
											<div className="mb-6">
												<h3 className="text-xl font-semibold text-primary mb-3">
													Key Modules
												</h3>
												<ul className="list-disc list-inside space-y-2 text-gray-300">
													{selectedProject.project_modules.map((module, index) => (
														<li key={index}>{module}</li>
													))}
												</ul>
											</div>
										)}

									<div className="flex gap-4">
										{selectedProject.live_url && (
											<a
												href={selectedProject.live_url}
												target="_blank"
												rel="noopener noreferrer"
												className="flex-1 text-center py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-primary/50 transition-all duration-300"
											>
												View Live Project
											</a>
										)}
										{selectedProject.github_url && (
											<a
												href={selectedProject.github_url}
												target="_blank"
												rel="noopener noreferrer"
												className="flex-1 text-center py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-semibold transition-all duration-300"
											>
												View on GitHub
											</a>
										)}
									</div>
								</div>
							</motion.div>
						</motion.div>
					)}
				</AnimatePresence>
			</section>

			{/* Contact Section */}
			<section
				id="contact"
				className="py-24 px-6 bg-gradient-to-b from-darker to-dark relative overflow-hidden"
			>
				<div className="absolute inset-0 opacity-5">
					<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary rounded-full filter blur-3xl"></div>
				</div>

				<div className="container mx-auto max-w-6xl relative z-10">
					<h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-gradient">
						Get In Touch
					</h2>

					<p className="text-center text-gray-400 mb-16 text-lg">
						Let's discuss your next project or opportunity
					</p>

					<div className="grid md:grid-cols-2 gap-12">
						<motion.div
							className="space-y-8"
							initial={{ opacity: 0, x: -50 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
						>
							<div>
								<h3 className="text-2xl font-bold text-white mb-4">Let's Connect</h3>
								<p className="text-gray-400 leading-relaxed">
									I'm always open to discussing new projects, creative ideas, or
									opportunities to be part of your vision. Feel free to reach out!
								</p>
							</div>

							<div className="space-y-4">
								<div className="flex items-center gap-4 p-4 bg-dark/50 rounded-xl border border-primary/20">
									<div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
										<svg
											className="w-6 h-6 text-primary"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
											/>
										</svg>
									</div>
									<div>
										<div className="text-gray-400 text-sm">Email</div>
										<div className="text-white font-semibold">your.email@example.com</div>
									</div>
								</div>

								<div className="flex items-center gap-4 p-4 bg-dark/50 rounded-xl border border-primary/20">
									<div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
										<svg
											className="w-6 h-6 text-primary"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
											/>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
											/>
										</svg>
									</div>
									<div>
										<div className="text-gray-400 text-sm">Location</div>
										<div className="text-white font-semibold">Your City, Country</div>
									</div>
								</div>
							</div>

							<div>
								<h4 className="text-lg font-semibold text-white mb-4">Follow Me</h4>
								<div className="flex gap-4">
									{socialLinks.map((social, index) => (
										<motion.a
											key={index}
											href={social.url}
											target="_blank"
											rel="noopener noreferrer"
											className="w-12 h-12 bg-dark/50 hover:bg-primary/20 border border-primary/20 hover:border-primary rounded-xl flex items-center justify-center text-gray-400 hover:text-primary transition-all duration-300"
											whileHover={{ y: -5 }}
											whileTap={{ scale: 0.95 }}
										>
											{social.icon}
										</motion.a>
									))}
								</div>
							</div>
						</motion.div>

						<motion.div
							initial={{ opacity: 0, x: 50 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
						>
							<form
								onSubmit={handleSubmit}
								className="space-y-6 bg-dark/50 p-8 rounded-2xl border border-primary/20"
							>
								<div>
									<label
										htmlFor="name"
										className="block text-sm font-semibold text-gray-300 mb-2"
									>
										Your Name
									</label>
									<input
										type="text"
										id="name"
										name="name"
										value={formData.name}
										onChange={handleChange}
										className="w-full px-4 py-3 bg-darker border border-primary/20 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
										required
									/>
								</div>

								<div>
									<label
										htmlFor="email"
										className="block text-sm font-semibold text-gray-300 mb-2"
									>
										Your Email
									</label>
									<input
										type="email"
										id="email"
										name="email"
										value={formData.email}
										onChange={handleChange}
										className="w-full px-4 py-3 bg-darker border border-primary/20 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
										required
									/>
								</div>

								<div>
									<label
										htmlFor="message"
										className="block text-sm font-semibold text-gray-300 mb-2"
									>
										Your Message
									</label>
									<textarea
										id="message"
										name="message"
										value={formData.message}
										onChange={handleChange}
										rows={5}
										className="w-full px-4 py-3 bg-darker border border-primary/20 rounded-lg text-white focus:outline-none focus:border-primary transition-colors resize-none"
										required
									></textarea>
								</div>

								<motion.button
									type="submit"
									className="w-full py-4 bg-gradient-to-r from-primary to-secondary rounded-lg text-white font-semibold hover:shadow-xl hover:shadow-primary/50 transition-all duration-300"
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
								>
									Send Message
								</motion.button>
							</form>
						</motion.div>
					</div>
				</div>
			</section>

			{/* Footer */}
			<footer className="bg-darker py-12 px-6 border-t border-primary/20">
				<div className="container mx-auto max-w-6xl">
					<div className="grid md:grid-cols-3 gap-8 mb-8">
						<div>
							<h3 className="text-2xl font-bold text-gradient mb-4">Portfolio</h3>
							<p className="text-gray-400">
								Building innovative solutions and creating exceptional digital experiences.
							</p>
						</div>

						<div>
							<h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
							<div className="space-y-2">
								{['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map(
									(link, index) => (
										<motion.a
											key={index}
											href={`#${link.toLowerCase()}`}
											className="block text-gray-400 hover:text-primary transition-colors"
											whileHover={{ x: 5 }}
										>
											{link}
										</motion.a>
									)
								)}
							</div>
						</div>

						<div>
							<h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
							<div className="flex gap-4">
								{[
									{ name: 'LinkedIn', icon: 'L' },
									{ name: 'GitHub', icon: 'G' },
									{ name: 'Twitter', icon: 'T' },
								].map((social, index) => (
									<motion.a
										key={index}
										href="#"
										className="w-10 h-10 bg-dark/50 hover:bg-primary/20 border border-primary/20 hover:border-primary rounded-lg flex items-center justify-center text-gray-400 hover:text-primary transition-all duration-300"
										whileHover={{ y: -5 }}
										whileTap={{ scale: 0.95 }}
									>
										{social.icon}
									</motion.a>
								))}
							</div>
						</div>
					</div>

					<div className="border-t border-primary/20 pt-8 text-center text-gray-400">
						<p>&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
					</div>
				</div>
			</footer>
		</div>
	);
};

export default Home;
