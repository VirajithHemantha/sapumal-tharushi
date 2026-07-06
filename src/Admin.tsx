import React, { useState } from 'react';

const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"];

export default function Admin() {
  const [prefix, setPrefix] = useState("Mr.");
  const [guestName, setGuestName] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [generatedMessage, setGeneratedMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const generateInvitation = () => {
    if (!guestName.trim()) {
      alert("Please enter a guest name.");
      return;
    }

    const baseUrl = window.location.origin;
    const url = new URL(baseUrl);
    url.searchParams.set("prefix", prefix);
    url.searchParams.set("name", guestName.trim());
    
    const link = url.toString();
    setGeneratedLink(link);

    const message = `Dear ${prefix} ${guestName.trim()} ❤️

With joyful hearts, we warmly invite you  to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ Sapumal & Tharushi`;

    setGeneratedMessage(message);
    setCopyStatus("");
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopyStatus(`Copied ${type}!`);
      setTimeout(() => setCopyStatus(""), 3000);
    });
  };

  return (
    <div className="h-[100dvh] w-full overflow-y-auto bg-[#f8f6f2] font-cinzel">
      <div className="min-h-full flex flex-col items-center py-10 md:py-20 px-4 md:px-6">
        <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-6 md:p-8 border border-[#8B0000]/20">
        <h1 className="text-3xl font-playball text-[#8B0000] mb-8 text-center">Wedding Link Generator</h1>
        
        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-600 tracking-widest uppercase">Prefix</label>
            <select 
              value={prefix} 
              onChange={(e) => setPrefix(e.target.value)}
              className="w-full bg-[#f8f6f2] border border-[#8B0000]/30 rounded-lg px-4 py-3 text-[#8B0000] focus:outline-none focus:ring-1 focus:ring-[#8B0000]"
            >
              {PREFIXES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-600 tracking-widest uppercase">Guest Name</label>
            <input 
              type="text" 
              placeholder="e.g. Sanjaya"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full bg-[#f8f6f2] border border-[#8B0000]/30 rounded-lg px-4 py-3 text-[#8B0000] placeholder:text-[#8B0000]/40 focus:outline-none focus:ring-1 focus:ring-[#8B0000]"
            />
          </div>

          <button 
            onClick={generateInvitation}
            className="w-full bg-[#8B0000] text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-black transition-colors mt-4"
          >
            Generate Link
          </button>
        </div>

        {generatedLink && (
          <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="border-t border-[#8B0000]/20 pt-8">
              <h2 className="text-sm font-bold text-slate-600 tracking-widest uppercase mb-4">Generated Link</h2>
              <div className="flex items-center gap-4 bg-[#f8f6f2] p-4 rounded-lg border border-[#8B0000]/20">
                <p className="flex-1 text-[#8B0000] text-sm break-all font-sans">{generatedLink}</p>
                <button 
                  onClick={() => copyToClipboard(generatedLink, "Link")}
                  className="px-4 py-2 bg-[#8B0000] text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-black transition-colors whitespace-nowrap"
                >
                  Copy Link Only
                </button>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-600 tracking-widest uppercase mb-4">Generated Message</h2>
              <div className="bg-[#f8f6f2] border border-[#8B0000]/20 rounded-lg p-4 mb-4">
                <p className="whitespace-pre-wrap text-[#8B0000] font-sans text-sm leading-relaxed">{generatedMessage}</p>
              </div>
              <button 
                onClick={() => copyToClipboard(generatedMessage, "Message")}
                className="w-full px-6 py-4 bg-[#8B0000] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-black transition-colors"
              >
                Copy Full Message
              </button>
            </div>
            
            {copyStatus && (
              <p className="text-center text-[#8B0000] font-bold text-sm">{copyStatus}</p>
            )}
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
