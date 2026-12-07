import bgFaberBooks from './images/faber-books.jpg';
import bgCarService from './images/sto-porshen-lviv-ukraine-car-service-interactive-business-website-poster.jpg';
import bgBentley from './images/bentley-skinner.jpg';
import bgStartup from '../../assets/startup/counterculture-ecosystem-universe-another-dimension-startup-vision-by-olexander-buhowski.jpg';

import taylors from './images/taylors-estateagents.jpg';
import wr from './images/west-riding.jpg';
import mb from './images/markbuchananproperty.jpg';
import hbv from './images/homesbyvictoria.jpg';
import h20 from './images/h2oluxembourg.jpg';

import { pathToVision } from '../../components/urlsData';

const projectsData = [
	{
		img: bgStartup,
		url: pathToVision,
		urlCode: 'https://github.com/buhowski/media-ecosystem',
		name: 'Media Ecosystem',
		year: '🧠',
		description:
			'Cross-industry startups. Modular SPA with animated routing. Multilingual Markdown rendering with dynamic table of contents. Interactive Canvas 2D brush-reveal effects. Cloudflare Functions. UI/UX design.',
		skills: ['React', 'TypeScript', 'Canvas API', 'SCSS', 'i18n', 'PWA', 'Cloudflare', 'UI/UX'],
		alt: 'Media Ecosystem startup concept preview — Another Dimension Universe Vision by Olexander Buhowski',
	},

	{
		img: bgCarService,
		url: `https://sto-porshen.pages.dev`,
		urlCode: 'https://github.com/buhowski/car-service',
		name: 'Automotive Service',
		year: '2026',
		description:
			'Responsive landing page. JavaScript animations. Headless CMS integration. Accessibility-focused UI. SEO optimization.',
		skills: [
			'Astro',
			'TypeScript',
			'SCSS',
			'Telegram Bot API',
			'Accessibility',
			'SEO',
			'Pages CMS',
		],
		alt: 'Automotive Service (STO Porshen) car repair website preview in Lviv, Ukraine',
	},

	{
		img: wr,
		url: 'https://west-riding.co.uk/',
		name: 'West Riding',
		year: '2025',
		description:
			'Custom WordPress theme. Conversion-focused UI/UX. Responsive layouts and PHP development.',
		skills: ['JavaScript', 'SCSS', 'WordPress', 'PHP'],
		alt: 'West Riding estate agents website preview featuring Saddleworth property listings',
	},

	{
		img: taylors,
		url: 'https://taylors-estateagents.co.uk/',
		name: 'Taylors Estate Agents',
		year: '2024',
		description:
			'Custom WordPress theme. Conversion-focused UI/UX. Responsive layouts and PHP development.',
		skills: ['JavaScript', 'SCSS', 'WordPress', 'PHP'],
		alt: 'Taylors Estate Agents website preview for residential sales and lettings in West Midlands',
	},

	{
		img: hbv,
		url: 'https://homesbyvictoria.co.uk/',
		name: 'Homes By Victoria',
		year: '2024',
		description:
			'Custom WordPress theme. Conversion-focused UI/UX. Responsive layouts and PHP development.',
		skills: ['JavaScript', 'SCSS', 'WordPress', 'PHP'],
		alt: 'Homes By Victoria real estate website homepage preview',
	},

	{
		img: mb,
		url: 'https://markbuchananproperty.co.uk/',
		name: 'Mark Buchanan',
		year: '2024',
		description:
			'Custom WordPress theme. Conversion-focused UI/UX. Responsive layouts and PHP development.',
		skills: ['JavaScript', 'SCSS', 'WordPress', 'PHP'],
		alt: 'Mark Buchanan Property real estate website homepage preview',
	},

	{
		img: bgBentley,
		url: 'https://www.bentley-skinner.co.uk',
		name: 'Bentley & Skinner',
		year: '2021',
		description:
			'Custom WordPress e-commerce theme. Pixel-perfect responsive UI. Barba.js page transitions. GSAP ScrollTrigger animations.',
		skills: ['JavaScript', 'Barba.js', 'GSAP', 'SCSS', 'WordPress'],
		alt: 'Bentley & Skinner luxury jewelry e-commerce website preview',
	},

	{
		img: bgFaberBooks,
		url: 'https://www.faber.co.uk/',
		name: 'Faber',
		year: '2021',
		description:
			'Custom WordPress e-commerce theme. Pixel-perfect responsive UI. GSAP ScrollTrigger animations.',
		skills: ['JavaScript', 'GSAP', 'SCSS', 'WordPress'],
		alt: 'Faber Books publishing e-commerce website homepage preview',
	},

	{
		img: h20,
		url: 'https://www.h2oluxembourg.com/',
		name: 'H2O Luxembourg',
		year: '2019',
		description:
			'Refactored legacy codebase. Interactive water ripple effects. JavaScript animations.',
		skills: ['jQuery', 'WebGL', 'JavaScript', 'SCSS'],
		alt: 'H2O Luxembourg real estate website preview with interactive water effects',
	},
];

export default projectsData;
