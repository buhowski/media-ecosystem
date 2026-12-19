import { useLayoutEffect } from 'react';

export const useActiveIndicator = (
	containerRef: React.RefObject<HTMLElement>,
	activeSelector: string,
) => {
	useLayoutEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		let isMounted = true;

		const updateIndicator = () => {
			if (!isMounted) return;
			const activeEl = container.querySelector<HTMLElement>(activeSelector);
			if (!activeEl) return;

			const containerRect = container.getBoundingClientRect();
			const activeRect = activeEl.getBoundingClientRect();

			const x = activeRect.left - containerRect.left + container.scrollLeft;
			const width = activeRect.width;

			container.style.setProperty('--indicator-x', `${x}px`);
			container.style.setProperty('--indicator-width', `${width}px`);
		};

		updateIndicator();

		const resizeObserver = new ResizeObserver(updateIndicator);
		resizeObserver.observe(container);

		const mutationObserver = new MutationObserver(updateIndicator);
		mutationObserver.observe(container, {
			attributes: true,
			subtree: true,
			attributeFilter: ['class', 'aria-pressed'],
		});

		document.fonts?.ready.then(updateIndicator);

		window.addEventListener('resize', updateIndicator);
		container.addEventListener('scroll', updateIndicator);

		return () => {
			isMounted = false;
			resizeObserver.disconnect();
			mutationObserver.disconnect();
			window.removeEventListener('resize', updateIndicator);
			container.removeEventListener('scroll', updateIndicator);
		};
	}, [containerRef, activeSelector]);
};
