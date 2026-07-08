import { useEffect, useRef } from "react";

const useInfiniteScroll = (
  callback: () => void,
  hasMore: boolean,
  isLoading: boolean,
) => {
  const observerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hasMore || isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          callback();
        }
      },
      { threshold: 0.5 },
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [callback, hasMore, isLoading]);

  return observerRef;
};

export default useInfiniteScroll;
