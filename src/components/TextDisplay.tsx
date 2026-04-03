import { useRef, useEffect } from 'react';
import type { CharacterState } from '@/types';

interface TextDisplayProps {
  characters: CharacterState[];
  cursorIndex: number;
}

export function TextDisplay({ characters, cursorIndex }: TextDisplayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (cursorRef.current && containerRef.current) {
      const container = containerRef.current;
      const cursor = cursorRef.current;
      const containerRect = container.getBoundingClientRect();
      const cursorRect = cursor.getBoundingClientRect();

      if (
        cursorRect.top < containerRect.top ||
        cursorRect.bottom > containerRect.bottom
      ) {
        cursor.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }
  }, [cursorIndex]);

  return (
    <div
      ref={containerRef}
      className="font-mono text-lg leading-relaxed p-6 bg-gray-900 rounded-lg border border-gray-800 max-h-48 overflow-y-auto select-none"
    >
      {characters.map((char, index) => {
        const isCursor = index === cursorIndex;
        let className = '';

        if (char.status === 'correct') {
          className = 'text-green-400';
        } else if (char.status === 'incorrect') {
          className = 'text-red-400 bg-red-400/20';
        } else {
          className = 'text-gray-500';
        }

        if (isCursor) {
          className += ' border-l-2 border-brand-400 -ml-px pl-px';
        }

        return (
          <span
            key={index}
            ref={isCursor ? cursorRef : undefined}
            className={className}
          >
            {char.char}
          </span>
        );
      })}
    </div>
  );
}
