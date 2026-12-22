import { useRef } from "react";
export function useCompletion(onComplete: () => void) {
  const completed = useRef(false);
  return () => {
    if (!completed.current) {
      completed.current = true;
      onComplete();
    }
  };
}
