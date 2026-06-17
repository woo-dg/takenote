import React, {
  createContext,
  FunctionComponent,
  MutableRefObject,
  useContext,
  useRef,
  useState,
} from 'react'
import { Editor } from 'codemirror'

interface TempStateContextInterface {
  addingTempCategory: boolean
  setAddingTempCategory(adding: boolean): void
  editor: MutableRefObject<Editor | null>
}

const initialContextValue = {
  addingTempCategory: false,
  setAddingTempCategory: (adding: boolean) => undefined,
  editor: { current: null },
}

const TempStateContext = createContext<TempStateContextInterface>(initialContextValue)

const useTempState = () => {
  const context = useContext(TempStateContext)

  if (!context) {
    throw new Error('useTempState must be used within a TempStateContext')
  }

  return context
}

const TempStateProvider: FunctionComponent = ({ children }) => {
  const [addingTempCategory, setAddingTempCategory] = useState(false)
  // Holds the live CodeMirror instance so non-editor containers (e.g. the menu
  // bar) can drive text manipulation. A ref keeps this non-serializable object
  // out of Redux and avoids re-renders when the instance is attached.
  const editor = useRef<Editor | null>(null)

  const value: TempStateContextInterface = {
    addingTempCategory,
    setAddingTempCategory,
    editor,
  }

  return <TempStateContext.Provider value={value}>{children}</TempStateContext.Provider>
}

export { TempStateProvider, useTempState }
