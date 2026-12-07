import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import Preloader from '../../../components/Preloader';
import { LANGUAGES, TocProps } from '../../../types/common';
import { useTabletLargeQuery } from '../../../config/useMediaQuery';

const TOC_PADDING_TOP = 65;
const TOC_TITLE = 'On This Page';

const TableOfContent: React.FC<TocProps> = ({
	onSelectIndex,
	activeHeadingId,
	headings,
	isLoadingContent,
	changeLanguage,
	currentLang,
}) => {
	const isTabletLarge = useTabletLargeQuery();
	const [isTocOpen, setIsTocOpen] = useState(false);
	const [listHeight, setListHeight] = useState(0);

	const tocRef = useRef<HTMLDivElement>(null);
	const listRef = useRef<HTMLDivElement>(null);
	const innerRef = useRef<HTMLDivElement>(null);

	const handleRetry = () => {
		const fallbackLang = LANGUAGES.find((l) => l !== currentLang) || 'en';

		changeLanguage(fallbackLang);

		setTimeout(() => {
			changeLanguage(currentLang);
		}, 400);
	};

	const tocErrorText = (
		<p className='toc-message'>
			<span>Oops</span>
			<span className='toc-message__text'>content not found</span>
			<button type='button' className='toc-message__btn' onClick={handleRetry}>
				Wake up neo
			</button>
		</p>
	);

	const toggleToc = () => setIsTocOpen((prev) => !prev);

	// Update TOC height dynamically
	useLayoutEffect(() => {
		if (!innerRef.current) return;
		const extraHeight = isTabletLarge ? TOC_PADDING_TOP + 2 : 2;

		setListHeight(isTocOpen ? innerRef.current.scrollHeight + extraHeight : 0);
	}, [isTocOpen, headings, isLoadingContent, isTabletLarge]);

	// Close TOC on outside click or Escape key
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (tocRef.current && !tocRef.current.contains(event.target as Node) && isTocOpen) {
				setIsTocOpen(false);
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && isTocOpen) {
				setIsTocOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [isTocOpen]);

	// Memoized TOC content
	const tocContent =
		!isLoadingContent && headings.length > 0 ? (
			headings.map((heading) => (
				<button
					type='button'
					key={heading.id}
					onClick={() => onSelectIndex(heading.id)}
					aria-current={activeHeadingId === heading.id ? 'location' : undefined}
					className={`h${heading.level}-toc-item ${activeHeadingId === heading.id ? 'is-active' : ''}`}
				>
					<span>{heading.text}</span>
				</button>
			))
		) : isTocOpen && isLoadingContent ? (
			<div className='toc-loading'>
				<Preloader />
			</div>
		) : isTocOpen && !isLoadingContent && headings.length === 0 ? (
			tocErrorText
		) : null;

	return (
		<div className={`table-content ${isTocOpen ? 'is-open' : ''}`} ref={tocRef}>
			<button
				type='button'
				className='table-content__btn'
				onClick={toggleToc}
				aria-label={`${isTocOpen ? 'Close' : 'Open'} On This Page navigation`}
				aria-expanded={isTocOpen}
			>
				<mark aria-hidden='true'>
					<span></span>
					<span></span>
					<span></span>
					<span></span>
					<span></span>
					<span></span>
				</mark>

				<span className='toc-title'>{TOC_TITLE}</span>
			</button>

			<div className='table-content__list' ref={listRef} style={{ height: `${listHeight}px` }}>
				<p className='table-content__title toc-title'>{TOC_TITLE}</p>

				<div
					className='table-content__container'
					style={
						{
							'--toc-padding-top': `${TOC_PADDING_TOP}px`,
						} as React.CSSProperties
					}
				>
					<div className='table-content__inner' ref={innerRef}>
						<div className='table-content__wrapper'>{tocContent}</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TableOfContent;
