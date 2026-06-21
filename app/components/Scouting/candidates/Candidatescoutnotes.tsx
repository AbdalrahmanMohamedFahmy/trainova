import { useState } from "react";
import { Plus, Trash2, X, Check } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import {
  addCandidateNote,
  deleteCandidateNote,
} from "@/features/candidate/candidateNotes/candidateNotes.thunks";

interface Props {
  candidateId: string;
}

export default function CandidateScoutNotes({ candidateId }: Props) {
  const dispatch = useAppDispatch();
  const { list, isLoading, error, isMutating } = useAppSelector(
    (state) => state.candidateNotes,
  );

 const [isAdding, setIsAdding] = useState(false);
   const [noteText, setNoteText] = useState("");
 
   const handleSaveNote = async () => {
     if (!noteText.trim() || isMutating) return;
     await dispatch(addCandidateNote({ candidateId, text: noteText.trim() }));
     setNoteText("");
     setIsAdding(false);
   };
 
   const handleCancelNote = () => {
     setNoteText("");
     setIsAdding(false);
   };
 
   // الأحدث يظهر تحت مش فوق
   const sortedNotes = [...list].sort(
     (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
   );

  const handleDeleteNote = (noteId: string) => {
    dispatch(deleteCandidateNote({ candidateId, noteId }));
  };

  return (
    <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-white">Scout Notes</span>
        <button
         onClick={() => setIsAdding(true)}
          disabled={isMutating || isAdding}
          className="flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-[11px] text-slate-400 hover:border-green-500 hover:text-green-400 disabled:opacity-50"
        >
          <Plus size={12} /> Add Note
        </button>
      </div>

       {isAdding && (
         <div className="mb-3 rounded-lg border border-slate-700 bg-slate-800 p-3">
           <textarea
             value={noteText}
             onChange={(e) => setNoteText(e.target.value)}
             placeholder="Write your note..."
             rows={3}
             autoFocus
             className="w-full resize-none rounded-md border border-slate-700 bg-slate-900 p-2 text-[13px] text-slate-200 outline-none focus:border-green-500"
           />
           <div className="mt-2 flex justify-end gap-2">
             <button
               onClick={handleCancelNote}
               className="flex items-center gap-1 rounded-md px-3 py-1.5 text-[12px] text-slate-400 hover:text-white"
             >
               <X size={12} /> Cancel
             </button>
             <button
               onClick={handleSaveNote}
               disabled={!noteText.trim() || isMutating}
               className="flex items-center gap-1 rounded-md bg-green-500 px-3 py-1.5 text-[12px] font-medium text-black hover:bg-green-400 disabled:opacity-50"
             >
               <Check size={12} /> Save
             </button>
           </div>
         </div>
       )}

      <div className="space-y-3">
        {isLoading ? (
          <div className="text-[13px] text-slate-400">Loading notes...</div>
        ) : error ? (
          <div className="text-[13px] text-red-400">{error}</div>
        ) : sortedNotes.length > 0 ? (
          sortedNotes.map((n, i) => (
            <div
              key={n.id}
              className={`group rounded-lg border-l-2 bg-slate-800 p-3 text-[13px] leading-relaxed ${
                i % 2 === 0 ? "border-l-green-500" : "border-l-blue-500"
              }`}
            >
              <div className="mb-1 flex items-center justify-between">
                <span
                  className={`text-xs font-semibold ${
                    i % 2 === 0 ? "text-green-400" : "text-blue-400"
                  }`}
                >
                  {n.createdByName || "Scout"}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400">
                    {new Date(n.createdAt).toLocaleDateString()}
                  </span>
                  <button
                    onClick={() => handleDeleteNote(n.id)}
                    className="opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
              <div className="text-slate-300">{n.text}</div>
            </div>
          ))
        ) : (
          <div className="text-[13px] text-slate-400">No notes yet.</div>
        )}
      </div>
    </div>
  );
}