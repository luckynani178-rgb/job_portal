'use client';

import { useState, useEffect } from 'react';

interface BookmarkProps {
  jobId: string;
  isBookmarked?: boolean;
}

export default function BookmarkButton({ jobId, isBookmarked = false }: BookmarkProps) {
  const [isMarked, setIsMarked] = useState(isBookmarked);

  useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    setIsMarked(bookmarks.includes(jobId));
  }, [jobId]);

  const toggleBookmark = () => {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    let newBookmarks;
    
    if (isMarked) {
      newBookmarks = bookmarks.filter((id: string) => id !== jobId);
    } else {
      newBookmarks = [...bookmarks, jobId];
    }
    
    localStorage.setItem('bookmarks', JSON.stringify(newBookmarks));
    setIsMarked(!isMarked);
  };

  return (
    <button
      onClick={toggleBookmark}
      className={`p-2 rounded-full transition-colors ${
        isMarked ? 'text-yellow-500 hover:text-yellow-600' : 'text-gray-400 hover:text-gray-500'
      }`}
      title={isMarked ? 'Remove from bookmarks' : 'Add to bookmarks'}
    >
      <svg
        className="w-6 h-6"
        fill={isMarked ? 'currentColor' : 'none'}
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
        />
      </svg>
    </button>
  );
}