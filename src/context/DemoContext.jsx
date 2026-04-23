import { createContext, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'mistake-prism-demo-session';

const defaultSession = {
  prompt: '',
  sampleId: '',
  source: '作业更正',
  inputMode: 'manual',
  recognition: null,
  reason: '',
  steps: ['', '', ''],
  variants: [],
  variantResponses: {},
};

function hydrateSession(rawSession) {
  if (!rawSession || typeof rawSession !== 'object') {
    return defaultSession;
  }

  return {
    ...defaultSession,
    ...rawSession,
    inputMode: rawSession.inputMode || defaultSession.inputMode,
    recognition:
      rawSession.recognition && typeof rawSession.recognition === 'object'
        ? rawSession.recognition
        : defaultSession.recognition,
    steps:
      Array.isArray(rawSession.steps) && rawSession.steps.length
        ? rawSession.steps
        : defaultSession.steps,
    variants: Array.isArray(rawSession.variants) ? rawSession.variants : [],
    variantResponses:
      rawSession.variantResponses && typeof rawSession.variantResponses === 'object'
        ? rawSession.variantResponses
        : {},
  };
}

function loadInitialSession() {
  if (typeof window === 'undefined') {
    return defaultSession;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? hydrateSession(JSON.parse(saved)) : defaultSession;
  } catch {
    return defaultSession;
  }
}

function sessionReducer(state, action) {
  switch (action.type) {
    case 'SET_QUESTION':
      return {
        ...defaultSession,
        prompt: action.payload.prompt.trim(),
        sampleId: action.payload.sampleId || '',
        source: action.payload.source || defaultSession.source,
        inputMode: action.payload.inputMode || defaultSession.inputMode,
        recognition: action.payload.recognition || defaultSession.recognition,
      };

    case 'SET_REASON':
      return {
        ...state,
        reason: action.payload,
      };

    case 'SET_STEPS':
      return {
        ...state,
        steps: action.payload.length ? action.payload : defaultSession.steps,
      };

    case 'SET_VARIANTS':
      return {
        ...state,
        variants: action.payload,
      };

    case 'UPDATE_VARIANT_RESPONSE':
      return {
        ...state,
        variantResponses: {
          ...state.variantResponses,
          [action.payload.id]: {
            ...state.variantResponses[action.payload.id],
            ...action.payload.patch,
          },
        },
      };

    case 'RESET':
      return defaultSession;

    default:
      return state;
  }
}

const DemoContext = createContext(null);

export function DemoProvider({ children }) {
  const [session, dispatch] = useReducer(sessionReducer, undefined, loadInitialSession);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }, [session]);

  const actions = {
    setQuestion(payload) {
      dispatch({ type: 'SET_QUESTION', payload });
    },
    setReason(reason) {
      dispatch({ type: 'SET_REASON', payload: reason });
    },
    setSteps(steps) {
      dispatch({ type: 'SET_STEPS', payload: steps });
    },
    setVariants(variants) {
      dispatch({ type: 'SET_VARIANTS', payload: variants });
    },
    updateVariantResponse(id, patch) {
      dispatch({ type: 'UPDATE_VARIANT_RESPONSE', payload: { id, patch } });
    },
    resetSession() {
      dispatch({ type: 'RESET' });
    },
  };

  return <DemoContext.Provider value={{ session, actions }}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);

  if (!context) {
    throw new Error('useDemo must be used within DemoProvider');
  }

  return context;
}
