import { useState } from "react";
import Heading from "./components/Heading";
import InputForm from "./components/InputForm";
import NoteSection from "./components/NoteSection";

const App = () => {
  const getData = () => {
    const raw = localStorage.getItem("all-notes");
    try {
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      console.error("Invalid localStorage data for all-users", error);
      return [];
    }
  };

  const [allNotes, setAllNotes] = useState(getData());
  return (
    <div className="text-zinc-100 bg-linear-to-br from-[#ea8d8d] via-[#a890fe] to-[#ea8d8d] h-screen w-full flex flex-col justify-between p-4 ">
      <Heading />
      <div className="h-[88%] w-full flex flex-col justify-between lg:flex-row">
        <InputForm setAllNotes={setAllNotes} />
        <NoteSection allNotes={allNotes} setAllNotes={setAllNotes} />
      </div>
    </div>
  );
};

export default App;
