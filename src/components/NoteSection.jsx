import Note from "./Note"

const NoteSection = ({setAllNotes, allNotes}) => {

    const deleteNote = (id)=>{
        const copy = [...allNotes];
        copy.splice(id, 1);
        setAllNotes(copy);
        localStorage.setItem("all-notes", JSON.stringify(copy));
    }

  return (
    <div className='notes-section w-full h-[50%] bg-zinc-50/20 backdrop-blur-2xl rounded-xl flex flex-wrap items-start justify-center content-start gap-2 overflow-auto py-4 lg:w-[59%] lg:h-full'>
        {allNotes.map((elem, idx)=>{
            return <Note key={idx} id={idx} deleteNote={deleteNote} {...elem}/>;         
        })}
    </div>
  )
}

export default NoteSection