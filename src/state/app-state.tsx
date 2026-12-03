import { createContext, useCallback, useContext, useMemo, useReducer, type ReactNode } from 'react';

import { memoriesMock, qabarsMock } from '@/features/qabar/data';
import { createQabar } from '@/features/qabar/lib/create-qabar';
import { surahsMock } from '@/features/quran/data';
import { visitsMock } from '@/features/visit/data';
import { todayIso } from '@/lib/format-date';
import type { Memory, Qabar, QabarDraft, ReadingProgress, Visit, VisitActivity } from '@/types';

type AppState = {
  qabars: Qabar[];
  visits: Visit[];
  memories: Memory[];
  reading: ReadingProgress;
};

type AppAction =
  | { type: 'add-qabar'; qabar: Qabar }
  | { type: 'add-visit'; visit: Visit }
  | { type: 'add-memory'; memory: Memory }
  | { type: 'set-reading'; reading: ReadingProgress };

type NewVisit = {
  qabarId: string;
  activity: VisitActivity;
  note: string;
};

type NewMemory = {
  qabarId: string;
  body: string;
};

type AppContextValue = {
  qabars: Qabar[];
  visits: Visit[];
  memories: Memory[];
  reading: ReadingProgress;
  addQabar: (draft: QabarDraft) => Qabar;
  addVisit: (input: NewVisit) => void;
  addMemory: (input: NewMemory) => void;
  setReading: (reading: ReadingProgress) => void;
};

const initialState: AppState = {
  qabars: qabarsMock,
  visits: visitsMock,
  memories: memoriesMock,
  reading: {
    surahId: surahsMock[0]?.id ?? 'surah-1',
    ayahNumber: 1,
  },
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'add-qabar':
      return { ...state, qabars: [action.qabar, ...state.qabars] };
    case 'add-visit':
      return { ...state, visits: [action.visit, ...state.visits] };
    case 'add-memory':
      return { ...state, memories: [action.memory, ...state.memories] };
    case 'set-reading':
      return { ...state, reading: action.reading };
    default:
      return state;
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addQabar = useCallback((draft: QabarDraft) => {
    const qabar = createQabar(draft);
    dispatch({ type: 'add-qabar', qabar });
    return qabar;
  }, []);

  const addVisit = useCallback((input: NewVisit) => {
    const visit: Visit = {
      id: `visit-${Date.now().toString(36)}`,
      qabarId: input.qabarId,
      activity: input.activity,
      note: input.note,
      visitedOn: todayIso(),
    };
    dispatch({ type: 'add-visit', visit });
  }, []);

  const addMemory = useCallback((input: NewMemory) => {
    const body = input.body.trim();
    if (!body) {
      return;
    }
    const memory: Memory = {
      id: `memory-${Date.now().toString(36)}`,
      qabarId: input.qabarId,
      body,
      rememberedOn: todayIso(),
    };
    dispatch({ type: 'add-memory', memory });
  }, []);

  const setReading = useCallback((reading: ReadingProgress) => {
    dispatch({ type: 'set-reading', reading });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      qabars: state.qabars,
      visits: state.visits,
      memories: state.memories,
      reading: state.reading,
      addQabar,
      addVisit,
      addMemory,
      setReading,
    }),
    [state.qabars, state.visits, state.memories, state.reading, addQabar, addVisit, addMemory, setReading],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return value;
}
