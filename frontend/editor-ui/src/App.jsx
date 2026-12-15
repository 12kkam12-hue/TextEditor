import React from 'react'
import { Background } from './components/Background'  
import { TextEditor } from './pages/TextEditor'
export default function App() {
  return (
    <div className="min-h-screen  text-text flex flex-col">
      <Background />
      <TextEditor />  
    </div>
  )
}