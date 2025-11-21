'use client';
import { createContext, useContext, useState } from "react";

const WatchHistoryContext = createContext();

export function WatchHistoryProvider({ children }) {
  const [watchHistory, setwatchHistory] = useState([]);

  const addToWatchHistory = (item) => {
    setwatchHistory((prev) => {
    const exists = prev.some(
      (p) => p.title === item.title
    );

    if (exists) return prev;
    return [...prev, item];
  });

  };

  return (
    <WatchHistoryContext.Provider value={{ watchHistory, addToWatchHistory }}>
      {children}
    </WatchHistoryContext.Provider>
  );
}

export const useWatchHistory = () => useContext(WatchHistoryContext);