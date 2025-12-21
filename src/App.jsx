import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [task, setTask] = useState([]);

  function submithandeler(e) {
    e.preventDefault();
    //if (!title.trim()) return; // Prevent empty notes
    let copytask = [...task];
    copytask.push({ title: title, content: content });
    setTask(copytask);
    setTitle("");
    setContent("");
  }

  function deleteNote(idx) {
    let copytask = [...task];
    copytask.splice(idx, 1);
    setTask(copytask);
  }

  // Array of colors for the notes to give them variety
  const colors = [
    "bg-yellow-200/90",
    "bg-blue-200/90",
    "bg-green-200/90",
    "bg-pink-200/90",
    "bg-purple-200/90",
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-yellow-500/30 font-sans selection:text-yellow-200">
      <div className="flex flex-col lg:flex-row h-screen overflow-hidden">
        
        {/* ================= Left: Form Section ================= */}
        <section className="lg:w-[400px] xl:w-[450px] p-8 lg:p-12 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/5 bg-[#0c0c0e]">
          <div className="mb-10">
            <h1 className="text-4xl font-black tracking-tighter text-white mb-2">
              NOTE<span className="text-yellow-400">PAD</span>
            </h1>
            <p className="text-zinc-500 text-sm">Capture your thoughts instantly.</p>
          </div>

          <form onSubmit={function(e) {
            
            submithandeler(e);
          }} className="flex flex-col gap-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Title</label>
              
              {/* PEHLA INPUT FOR HEADING */}
              
              <input
                value={title}
                onChange={function (e) {
                  setTitle(e.target.value)
                  
                }}
                type="text"
                placeholder="Meeting notes..."
                className="w-full px-5 py-4 rounded-2xl bg-zinc-900 border border-white/5 focus:border-yellow-400/50 focus:ring-4 focus:ring-yellow-400/10 outline-none transition-all placeholder-zinc-600"
              />
            </div>

 {/* DETAILED VALA INPUT  */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Content</label>
              <textarea
                value={content}
                onChange={function (e) {
                  setContent(e.target.value)
                }}
                placeholder="Write something brilliant..."
                className="w-full h-48 px-5 py-4 rounded-2xl bg-zinc-900 border border-white/5 focus:border-yellow-400/50 focus:ring-4 focus:ring-yellow-400/10 outline-none resize-none transition-all placeholder-zinc-600"
              />
            </div>
{/* button */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl font-bold bg-yellow-400 text-black hover:bg-yellow-300 active:scale-[0.98] transition-all shadow-lg shadow-yellow-400/10 mt-2"
            >
              Save Note
            </button>
          </form>
        </section>

        {/* ================= Right: Display Section ================= */}
        <main className="flex-1 p-8 lg:p-12 overflow-y-auto custom-scrollbar bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black">
          <header className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              Your Library 
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-zinc-400 border border-white/10">
                {task.length}
              </span>
            </h2>
          </header>

          {task.length === 0 ? (
            <div className="h-2/3 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-3xl">
              <p className="text-zinc-600 font-medium">No notes yet. Start typing on the left!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
              {task.map((detail, idx) => (
                
                <div
                  // key={idx}
                  className={`group relative flex flex-col justify-between h-64 p-6 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl shadow-black/50 ${colors[idx % colors.length]}`}
                >
                  <div className="overflow-hidden">
                    <h3 className="text-zinc-900 text-lg font-bold leading-tight mb-3 line-clamp-2">
                      {detail.title}
                    </h3>
                    <p className="text-zinc-800/80 text-sm leading-relaxed line-clamp-5">
                      {detail.content}
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-tighter text-zinc-900/40">
                      Note #{idx + 1}
                    </span>
                    <button
                      onClick={() => deleteNote(idx)}// for deleting note
                      className="p-2.5 bg-black/10 hover:bg-red-500 hover:text-white rounded-xl transition-colors text-zinc-900"
                      title="Delete Note"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                        <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;