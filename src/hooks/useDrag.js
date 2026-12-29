import { useState, useRef } from "react";

export function useDrag() {
  const [activeElementId, setActiveElementId] = useState(null);
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
  const grabOffSet = useRef({ x: 0, y: 0 });
  const boxListPosition = useRef({ x: 0, y: 0 });

  function updateDragPosition(event) {
    setDragPosition({
      x: event.clientX - grabOffSet.current.x - boxListPosition.current.x,
      y: event.clientY - grabOffSet.current.y - boxListPosition.current.y,
    });
  }

  function pressElement(event, id) {
    const box = event.currentTarget.getBoundingClientRect();
    const boxList = event.currentTarget.offsetParent.getBoundingClientRect();

    grabOffSet.current = {
      x: event.clientX - box.left,
      y: event.clientY - box.top,
    };
    boxListPosition.current = { x: boxList.left, y: boxList.top };
    setActiveElementId(id);

    updateDragPosition(event);
  }

  function moveElement(event) {
    if (activeElementId === null) return;

    updateDragPosition(event);
  }

  return { activeElementId, pressElement, dragPosition, moveElement };
}
