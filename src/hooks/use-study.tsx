import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { initialState, parseSaved, type SavedState } from "@/lib/study";
const KEY = "receita-federal-estudos-v1";
const Context = createContext<{
  state: SavedState;
  setState: React.Dispatch<React.SetStateAction<SavedState>>;
  ready: boolean;
  storageError: boolean;
} | null>(null);
export function StudyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initialState);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      setState(parseSaved(localStorage.getItem(KEY)));
    } catch {
      setStorageError(true);
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(KEY, JSON.stringify(state));
      } catch {
        setStorageError(true);
      }
  }, [state, ready]);
  return (
    <Context.Provider value={{ state, setState, ready, storageError }}>{children}</Context.Provider>
  );
}
export function useStudy() {
  const context = useContext(Context);
  if (!context) throw new Error("StudyProvider necessário");
  return context;
}
