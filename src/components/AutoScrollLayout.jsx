import { useEffect, useRef } from "react";

const AutoScrollLayout = ({ children }) => {
  const containerRef = useRef(null);
  const stateRef = useRef({
    speed: 2.5,             // 스크롤 속도 (원하는 대로 조절 가능)
    isUserScrolling: false,
    timeoutId: null,
  });

  useEffect(() => {
    let animationFrameId;

    const scrollLoop = () => {
      const state = stateRef.current;

      if (!state.isUserScrolling) {
        const currentScroll = window.scrollY || document.documentElement.scrollTop;
        
        // 원본 콘텐츠 하나의 실제 높이 (전체 높이의 딱 절반)
        const halfHeight = document.documentElement.scrollHeight / 2;

        // 원본 영역을 벗어나 복사본 영역으로 넘어가는 순간, 티 안나게 꼭대기로 순간이동
        if (currentScroll >= halfHeight) {
          window.scrollTo(0, currentScroll - halfHeight);
        } else {
          // 평소에는 지정한 속도대로 계속 아래로만 이동
          window.scrollTo(0, currentScroll + state.speed);
        }
      }

      animationFrameId = requestAnimationFrame(scrollLoop);
    };

    // 사용자의 마우스 휠, 터치 조작 감지
    const handleUserInteraction = () => {
      stateRef.current.isUserScrolling = true;

      if (stateRef.current.timeoutId) {
        clearTimeout(stateRef.current.timeoutId);
      }

      // 사용자가 조작을 멈추고 1.5초 후에 다시 자동 무한 스크롤 재개
      stateRef.current.timeoutId = setTimeout(() => {
        stateRef.current.isUserScrolling = false;
      }, 1500);
    };

    window.addEventListener("wheel", handleUserInteraction, { passive: true });
    window.addEventListener("touchmove", handleUserInteraction, { passive: true });

    animationFrameId = requestAnimationFrame(scrollLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("wheel", handleUserInteraction);
      window.removeEventListener("touchmove", handleUserInteraction);
      if (stateRef.current.timeoutId) clearTimeout(stateRef.current.timeoutId);
    };
  }, []);

  return (
    <div ref={containerRef}>
      {/* 1. 원본 콘텐츠 세트 */}
      <div>{children}</div>
      {/* 2. 무한 스크롤 연결을 위한 복사본 세트 (Footer 밑에 바로 이어서 Hero가 나오도록 함) */}
      <div aria-hidden="true">{children}</div>
    </div>
  );
};

export default AutoScrollLayout;