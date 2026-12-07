import React, { useState } from 'react';
import PageHelmet from '../../components/PageHelmet';
import { aboutMetaTags } from '../../components/metaTagsBasic';
import { useTabletQuery } from '../../config/useMediaQuery';
import dotsData from './aboutData';
import basePhoto from './images/body.png';

import './About.scss';

const About = () => {
	const useTablet = useTabletQuery();
	const [active, setActive] = useState('');

	const addActiveClass = (e: React.SyntheticEvent<HTMLElement>) => {
		const hoveredItemId = e.currentTarget.id;

		if (active === hoveredItemId) {
			setActive('');
		} else {
			setActive(hoveredItemId);
		}
	};

	return (
		<div className='wrapper about-wrapper'>
			<PageHelmet metaTags={aboutMetaTags} />

			<div className='title-block'>
				<h1 className='base-title h1'>Starter Pack</h1>
			</div>

			<div className='about-info'>
				<div className=''>
					<img
						className='about-info__img'
						src={basePhoto}
						alt='Portrait of Olexander Tsiomakh (Olexander Buhowski) with interactive story hotspots.'
					/>
				</div>

				{dotsData.map(({ classItem, title, titleSub, img }, index) => {
					return (
						<div className={`about-item ${classItem}`} key={index}>
							<button
								type='button'
								id={classItem}
								onMouseEnter={!useTablet ? addActiveClass : undefined}
								onClick={addActiveClass}
								aria-label={titleSub ? `${titleSub} ${title}` : title}
								aria-expanded={active === classItem}
								className={`ball ${active === classItem ? ' active' : ''}`}
							></button>

							<div className='show'>
								<p className='title'>
									{titleSub && <span className='title__sub'>{titleSub} </span>}
									{title}
								</p>

								{img}
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default About;
