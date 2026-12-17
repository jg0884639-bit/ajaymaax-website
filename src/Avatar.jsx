import { useEffect, useRef } from 'react';

export default function Avatar() {
  const imageRef = useRef(null);
  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    const move = event => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const leave = () => { targetX = 0; targetY = 0; };
    const animate = () => {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;
      image.style.transform = `translate3d(${currentX * 25}px, ${currentY * 13}px, 0) rotateY(${currentX * 9}deg) rotateX(${currentY * -6}deg) rotateZ(${currentX * 3}deg)`;
      frame = requestAnimationFrame(animate);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    frame = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="avatar-stage">
    <div className="avatar-follow" ref={imageRef}>
      <img src={`${import.meta.env.BASE_URL}ajay-avatar.webp`} alt="AJAY, the AJAYMAAX creator avatar" draggable="false" />
    </div>
    <div className="avatar-caption"><span className="avatar-caption-dot" /> MOVE YOUR CURSOR · AJAY FOLLOWS</div>
  </div>;
}
