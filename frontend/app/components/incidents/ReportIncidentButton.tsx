import { PlusIcon } from "lucide-react"
import { useState } from 'react'
import ReportIncidentModal from "../incidents/ReportIncidentModal"

const ReportIncidentButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return( 
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40
          max-w-[calc(100vw-2rem)]
          bg-indigo-500 hover:bg-indigo-600
          flex items-center px-4 py-2 cursor-pointer
          rounded-full text-white font-semibold text-sm
          gap-2 shawdow-lg sm-px-5 transition-colors
        "
      >
      <PlusIcon className="w-4 h-4 shrink-0" strokeWidth={2} />
        <span className="hidden sm:inline">Report Incident</span>
      </button>

      <div className="flex items-center justify-center">
        <ReportIncidentModal 
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}      
        />
      </div>
    </>
  )
}

export default ReportIncidentButton;