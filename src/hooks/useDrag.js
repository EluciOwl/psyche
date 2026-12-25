import { useState, useRef } from "react";

export function useDrag() {
  const [activeElementId, setActiveElementId] = useState(null);
  const grabOffset = useRef({ x: 0, y: 0 });

  function pressElement(event, id) {
    const box = event.currentTarget.getBoundingClientRect();

    grabOffset.current = {
      x: event.clientX - box.left,
      y: event.clientY - box.top,
    };
    setActiveElementId(id);
  }

  return { activeElementId, pressElement };
}
