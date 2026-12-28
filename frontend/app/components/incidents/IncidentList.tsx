import { useIncident } from "../../hooks/useIncident"
import BasicTable from "../shared/BasicTable";
import { Incident, IncidentStatus } from "@/app/types/types";
import { useState } from 'react';
import IncidentCard from '../incidents/IncidentCard';   
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { incidentColumns, collapsedIncidentColumns, mobileIncidentColumns } from "./columns";
import { useMediaQuery } from "@/app/hooks/useMediaQuery";

const IncidentList = () => {
  const[page, setPage] = useState(1);
  const pageSize = 6;
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);
  const [status, setStatus] = useState<IncidentStatus | undefined>()
  
  const { data, error, isLoading } = useIncident(page, pageSize, status);
  console.log(data)

  const isMobile = useMediaQuery('(max-width: 767px)')

  if (error) return <div>Something went wrong</div>        
  if (isLoading) return <div>Loading...</div>

  const incidents = data?.data || [];
  const totalIncidents = data?.meta?.total
  const totalPages = data?.meta?.totalPages || 1;


  const selectedIncident = incidents.find(
    (inc)=> inc.incidentId === selectedIncidentId
  ) ?? null;

  const handleRowClick = (incident : Incident) => {

    if(selectedIncidentId === incident.incidentId) {
      setSelectedIncidentId(null)
    } else {
      setSelectedIncidentId(incident.incidentId)
    }
  };

  const maxVisiblePages = 5;

  let startPage = Math.max(1, page - 2);
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if(endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  const pageNumbers = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index
  )
 
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between gap-3 mb-4 items-start">
        <div className="flex items-center justify-center gap-2 sm:flex-row">
          <h3 className="font-bold text-lg">All Incidents</h3>
          <span className="border rounded-full text-xs font-mono px-1 bg-slate-200 dark:bg-slate-700"> {totalIncidents} items</span>
        </div>
        <div className="bg-slate-200 border dark:bg-slate-800 border-slate-300 dark:border-slate-800 rounded-lg px-1 py-1 flex justify-center gap-2 hover:cursor">
          <button className={`px-4 py-1 rounded-sm text-xs uppercase font-semibold ${
            status === undefined ? "bg-white dark:bg-slate-600 shadow-sm"
            : ""
          }`}
            onClick={() => {
              setStatus(undefined);
              setPage(1);
              setSelectedIncidentId(null)
            }}
          >All</button>
          <button className={`px-4 py-1 rounded-sm text-xs uppercase font-semibold ${
            status === "OPEN" ? "bg-white dark:bg-slate-600 shadow-sm" : ""
          }`}
            onClick={() => {
              setStatus("OPEN")
              setPage(1);
              setSelectedIncidentId(null)
            }}
          >Open</button>
          <button className={`px-4 py-1 text-xs uppercase font-semibold rounded-sm ${
            status === "RESOLVED" ? "bg-white dark:bg-slate-600 shawdow-sm" : ""
          }`}
            onClick={() => {
              setStatus("RESOLVED")
              setPage(1);
              setSelectedIncidentId(null)
            }}
          >Resolved</button>
        </div>
      </div>
      <div className="flex gap-6 overflow-hidden lg:">

        <div className={`transition-all duration-300 min-w-0 shrink-0 ${selectedIncident ? 'hidden lg:block lg:w-[45%] lg:shrink-0' : 'w-full'}`}>
          <BasicTable   
            data={incidents} 
            columns={isMobile ? mobileIncidentColumns : selectedIncident ? collapsedIncidentColumns : incidentColumns} 
            onRowClick={handleRowClick}
            selectedId={selectedIncidentId}
          />
        </div>

        
        {selectedIncident && (
          <div className="flex-1 min-w-0 animate-in slide-in-from-right duration-300">
          <div className="
            flex items-center justify-between px-4 mb-2
          ">
            <button
              onClick={() => setSelectedIncidentId(null)}
              className="lg:hidden flex items-center gap-1 text-sm font-semibold text-muted-foreground"
            >
              <ChevronLeftIcon className="w-4 h-4" /> Back to list
            </button>
            <h2 className="hidden lg:block font-mono text-base text-slate-500 uppercase font-bold tracking-tighter">
              Incident Details
            </h2>
            <button 
              aria-label="Close details"
              onClick={() => setSelectedIncidentId(null)}
            >
              <XMarkIcon className="w-6 h-6 stroke-slate-500 stroke-2"/>
            </button>
          
          </div>
          <div className="w-full">
            <IncidentCard 
              incident={selectedIncident}
              key={selectedIncident.incidentId}
            />
          </div>
        </div>
        )}
      </div>
      <div className="flex items-center justify-end mt-6 px-1">
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setPage(page -1)}
            disabled={page === 1}
            aria-label="Previous page"
            className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronLeftIcon className="w-4 h-4 stroke-slate-500 stroke-2"/> 
          </button>

          {
            pageNumbers.map((num) => (
              <button
                key={num}
                onClick={() => setPage(num)}
                className={`
                    w-8 h-8 flex items-center justify-center rounded-sm text-sm font-medium transition-colors
                  ${page === num
                    ? 'bg-indigo-600 text-white border border-indigo-600'
                    : ' dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-800'}
                  `}
              >
                {num}
              </button>
            ))
          }

          <button
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
            aria-label="Next page"
            className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronRightIcon className="w-4 h-4 stroke-slate-500 stroke-2"/>
          </button>
        </div>
      </div>
    </div>
  )
}


export default IncidentList