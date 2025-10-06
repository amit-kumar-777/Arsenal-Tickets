import { useRef, useEffect } from 'react';

export default function DraggableScrollContainer({ children }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    const slider = scrollRef.current;
    if (!slider) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    // Mouse drag
    const mouseDownHandler = (e) => {
      isDown = true;
      slider.classList.add('cursor-grabbing');
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    };

    const mouseMoveHandler = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5;
      slider.scrollLeft = scrollLeft - walk;
    };

    const stopDragging = () => {
      isDown = false;
      slider.classList.remove('cursor-grabbing');
    };

    // Touch drag
    let touchStartX = 0;
    let touchScrollLeft = 0;

    const touchStartHandler = (e) => {
      touchStartX = e.touches[0].pageX;
      touchScrollLeft = slider.scrollLeft;
    };

    const touchMoveHandler = (e) => {
      const x = e.touches[0].pageX;
      const walk = (x - touchStartX) * 1.5;
      slider.scrollLeft = touchScrollLeft - walk;
    };

    // Prevent wheel & keyboard scroll
    const wheelHandler = (e) => e.preventDefault();
    const keydownHandler = (e) => {
      const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'PageDown', 'PageUp', ' '];
      if (keys.includes(e.key)) e.preventDefault();
    };

    // Mouse events
    slider.addEventListener('mousedown', mouseDownHandler);
    slider.addEventListener('mousemove', mouseMoveHandler);
    slider.addEventListener('mouseup', stopDragging);
    slider.addEventListener('mouseleave', stopDragging);

    // Touch events
    slider.addEventListener('touchstart', touchStartHandler);
    slider.addEventListener('touchmove', touchMoveHandler);

    // Prevent default scrolling
    slider.addEventListener('wheel', wheelHandler, { passive: false });
    window.addEventListener('keydown', keydownHandler);

    // Cleanup
    return () => {
      slider.removeEventListener('mousedown', mouseDownHandler);
      slider.removeEventListener('mousemove', mouseMoveHandler);
      slider.removeEventListener('mouseup', stopDragging);
      slider.removeEventListener('mouseleave', stopDragging);
      slider.removeEventListener('touchstart', touchStartHandler);
      slider.removeEventListener('touchmove', touchMoveHandler);
      slider.removeEventListener('wheel', wheelHandler);
      window.removeEventListener('keydown', keydownHandler);
    };
  }, []);

  return (
    <div
      ref={scrollRef}
      className="cursor-grab select-none"
      style={{
        overflowX: 'hidden',
        WebkitOverflowScrolling: 'touch', // smooth iOS scroll
      }}
    >
      {children}
    </div>
  );
}
