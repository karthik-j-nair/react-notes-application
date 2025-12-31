import { Trash2 } from 'lucide-react';

const Note = ({id, noteHead, noteContent, deleteNote}) => {
  return (
    <div className="note-card w-[90%] p-4 flex flex-col gap-2 bg-[#a890fe]/80 rounded-xl lg:w-[30%]">
      <h2 className="text-lg text-left">{id + 1}.{" "}{noteHead}</h2>
      <p>{noteContent}</p>
      <button onClick={()=> deleteNote(id)} className="cursor-pointer outline-none bg-red-400 px-4 py-2 rounded-xl font-semibold flex gap-2 items-center active:scale-95 transition-all duration-300 ease-in-out"><Trash2 size={16} strokeWidth={1} /> Delete</button>
    </div>
  )
}

export default Note
