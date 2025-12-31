import { ClipboardPlus } from 'lucide-react';
import { useState } from 'react';

const InputForm = ({setAllNotes}) => {

    const [noteHead, setNoteHead] = useState('');
    const [noteContent, setNoteContent] = useState('');

    const submitHandler = (e)=> {
        e.preventDefault();

        setAllNotes((prev)=> {
            const newNote = [...prev, {noteHead, noteContent}];
            // console.log(newNote);
            localStorage.setItem("all-notes", JSON.stringify(newNote));
            return newNote;
        })
        
        setNoteContent('');
        setNoteHead('');
    }

  return (
    <div className='user-input w-full h-[47.5%] bg-zinc-50/20 backdrop-blur-2xl p-4 rounded-xl lg:w-[40%] lg:h-full'>
        <form onSubmit={(e)=> submitHandler(e)} className="h-full flex flex-col justify-center items-center gap-4">
            <input required value={noteHead} onChange={(dets)=> setNoteHead(dets.target.value)}  className="w-[90%] h-[15%] outline-none border-2 rounded-2xl p-2 text-[1.3rem] lg:h-[10%] lg:text-2xl" type="text" placeholder="Enter Notes Heading"/>

            <textarea required value={noteContent} onChange={(dets)=> setNoteContent(dets.target.value)} className="w-[90%] h-[55%] outline-none border-2 rounded-2xl p-2 text-[1.2rem] lg:text-2xl" name="note" id="note" rows={4} placeholder="Enter Your Text"></textarea>
            <button type='submit' className="cursor-pointer outline-none bg-[#ea8d8d] px-4 py-2 rounded-xl font-semibold flex gap-2 items-center active:scale-95 transition-all duration-300 ease-in-out"><ClipboardPlus size={18} strokeWidth={2} /> ADD</button>
        </form>
    </div>
  )
}

export default InputForm