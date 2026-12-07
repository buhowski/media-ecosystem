import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { pathToVision, pathToAbout, pathToProjects } from '../urlsData';
import { useTabletQuery } from '../../config/useMediaQuery';
import Socials from '../socials/Socials';
import socialData from '../socials/socialData';
import { HeaderLogo } from '../../assets/svg/icons';
import { isPathActive } from '../../config/pathUtils';
import { startupsMap } from '../../pages/startups/startupsMap';
import { fastScrollTo, toggleScrollLock } from '../../pages/startups/helpers/navigationHelper';
import { NEXT_PAGE_RATIO } from '../../App';
import { nickName } from '../../components/metaTagsBasic';

import './Header.scss';

interface MobileMenuProps {
	isOpen: boolean;
	navItems: React.ReactNode;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, navItems }) => {
	return (
		<div className={`mobile-menu ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
			<nav className='mobile-menu__content' aria-label='Mobile navigation'>
				<div className='mobile-menu__inner'>
					<ul className='mobile-nav'>{navItems}</ul>
					<Socials
						socialData={socialData}
						items={[{ id: 'github' }, { id: 'linkedin' }, { id: 'telegram' }, { id: 'instagram' }]}
					/>
				</div>
			</nav>
		</div>
	);
};

const Header = () => {
	const tabletQuery = useTabletQuery();
	const [menuOpen, setMenuOpen] = useState(false);

	const location = useLocation();
	const isActive = isPathActive(Object.keys(startupsMap), location.pathname);

	const linksData = [
		{
			pageLink: pathToVision,
			pageName: `Universe`,
			activeClass: isActive ? 'active' : '',
		},
		{
			pageLink: pathToAbout,
			pageName: 'About',
			activeClass: '',
		},
		{
			pageLink: pathToProjects,
			pageName: 'Portfolio',
			activeClass: '',
		},
	];

	const navLinkItems = linksData.map(({ pageLink, pageName, activeClass }, i) => {
		return (
			<li className='nav-item' key={i}>
				<NavLink className={`nav-link ${activeClass}`} to={`${pageLink}`}>
					<span>{pageName}</span>
				</NavLink>
			</li>
		);
	});

	const LogoNavLink = () => {
		return (
			<NavLink className='logo-link' to='/' aria-label={nickName}>
				<HeaderLogo aria-hidden='true' />
			</NavLink>
		);
	};

	const toggleMenu = () => setMenuOpen((prev) => !prev);

	useEffect(() => {
		toggleScrollLock(menuOpen);

		if (!menuOpen) return () => toggleScrollLock(false);

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setMenuOpen(false);
		};
		window.addEventListener('keydown', handleKeyDown);

		return () => {
			toggleScrollLock(false);
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [menuOpen]);

	useEffect(() => {
		const timer = setTimeout(() => {
			fastScrollTo(0, 0);
			setMenuOpen(false);
		}, NEXT_PAGE_RATIO);

		return () => {
			clearTimeout(timer);
		};
	}, [location.pathname]);

	return (
		<>
			<header className={`header ${menuOpen ? ' header-overflow' : ''}`}>
				<div className='wrapper'>
					{tabletQuery ? (
						<>
							<LogoNavLink />

							<button
								type='button'
								className='mobile-menu-btn'
								onClick={toggleMenu}
								aria-label={menuOpen ? 'Close menu' : 'Open menu'}
								aria-expanded={menuOpen}
							>
								{Array.from({ length: 6 }).map((_, i) => (
									<span key={i} aria-hidden='true' />
								))}
							</button>
						</>
					) : (
						<>
							<nav className='header-nav header-nav--desktop' aria-label='Main navigation'>
								<LogoNavLink />

								<ul className='header-nav__list'>{navLinkItems}</ul>
							</nav>
						</>
					)}
				</div>
			</header>

			{tabletQuery && <MobileMenu isOpen={menuOpen} navItems={navLinkItems} />}
		</>
	);
};

export default Header;
