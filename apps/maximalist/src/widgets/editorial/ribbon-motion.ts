import { gsap } from 'gsap';

export function observeCatalogRibbon(root: HTMLElement) {
  const ribbon = root.querySelector<HTMLElement>('#news')!;
  let ink: gsap.Context | undefined;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) {
        return;
      }

      observer.disconnect();
      ribbon.setAttribute('data-entered', '');
      ink = gsap.context(() => {
        gsap.from('a > p, a > div > p', {
          x: 12,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.05,
          clearProps: 'transform',
        });
      }, ribbon);
    },
    { rootMargin: '0px 0px -4% 0px' },
  );
  observer.observe(ribbon);

  return () => {
    observer.disconnect();
    ink?.revert();
    ribbon.removeAttribute('data-entered');
  };
}
