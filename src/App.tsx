import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Briefcase, GraduationCap, Wrench, Award, Calendar, ChevronRight, Download, Copy, Check, Info } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function App() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showMobileHelp, setShowMobileHelp] = useState(false);

  const handleDownloadPDF = async () => {
    // Try native print first as it's higher quality
    window.print();
  };

  const handleGeneratePDF = async () => {
    const element = document.getElementById('cv-content');
    if (!element) return;

    setIsGenerating(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        windowWidth: 1200 // Force a desktop-like width for the capture
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save('Popoola_Ahmed_Adebayo_CV.pdf');
    } catch (error) {
      console.error('PDF Generation failed:', error);
      alert('Direct download failed. Please use the "Print" option or copy the link to open in a full browser.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-6 px-4 sm:py-10 sm:px-6 lg:px-8 font-sans selection:bg-blue-200 print:bg-white print:py-0 print:px-0">
      
      {/* Mobile Help Modal */}
      {showMobileHelp && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Info className="text-blue-600" /> Mobile Save Guide
            </h3>
            <div className="space-y-4 text-sm text-slate-600">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <p className="font-bold text-slate-800 mb-1">On iPhone (Safari):</p>
                <p>Tap the <strong>Share</strong> icon (square with arrow) → Scroll down → Tap <strong>Print</strong> → Pinch out on the preview to see the PDF → Tap Share again to Save.</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <p className="font-bold text-slate-800 mb-1">On Android (Chrome):</p>
                <p>Tap the <strong>Three Dots</strong> (⋮) → Tap <strong>Share</strong> → Tap <strong>Print</strong> → Select <strong>Save as PDF</strong> from the dropdown.</p>
              </div>
              <p className="text-xs text-slate-400 italic">Note: If you are inside an app (like LinkedIn or Twitter), tap the "Copy Link" button below and open it in your main browser app.</p>
            </div>
            <button 
              onClick={() => setShowMobileHelp(false)}
              className="w-full mt-6 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col items-end gap-3 print:hidden z-50 max-w-[calc(100vw-3rem)]">
        <div className="flex flex-wrap justify-end gap-2">
          <button 
            onClick={copyToClipboard}
            className="bg-white text-slate-700 p-3 rounded-full shadow-lg border border-slate-200 hover:bg-slate-50 active:scale-95 transition-all flex items-center gap-2 font-medium text-sm"
            title="Copy Link"
          >
            {copied ? <Check size={18} className="text-green-600" /> : <Copy size={18} />}
            <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>
          
          <button 
            onClick={() => setShowMobileHelp(true)}
            className="bg-white text-slate-700 p-3 rounded-full shadow-lg border border-slate-200 hover:bg-slate-50 active:scale-95 transition-all flex items-center gap-2 font-medium text-sm"
          >
            <Info size={18} className="text-blue-600" />
            <span className="hidden sm:inline">Help</span>
          </button>
        </div>

        <div className="flex flex-col gap-2 w-full sm:w-auto">
          <button 
            onClick={handleDownloadPDF}
            className="bg-slate-900 text-white px-6 py-3 rounded-full shadow-xl hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-2 font-bold text-sm sm:text-base"
          >
            <Download size={20} />
            Option 1: Print / Save PDF
          </button>
          
          <button 
            onClick={handleGeneratePDF}
            disabled={isGenerating}
            className="bg-blue-600 text-white px-6 py-3 rounded-full shadow-xl hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-2 font-bold text-sm sm:text-base disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Download size={20} />
            )}
            {isGenerating ? 'Generating...' : 'Option 2: Direct Download'}
          </button>
        </div>
      </div>

      <div 
        id="cv-content"
        className="max-w-5xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row print:shadow-none print:rounded-none print:max-w-full print:flex-row"
        style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
      >
        {/* Left Column */}
        <div className="md:w-1/3 print:w-[33.333333%] bg-slate-900 text-white p-8 flex flex-col">
          <div className="flex flex-col items-center mb-10">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-slate-700 mb-6 shadow-xl bg-slate-800 flex items-center justify-center relative">
              <img 
                src="https://lh3.googleusercontent.com/d/196yzuLXXDMcjbvxBglYvNFe9aX63s405" 
                alt="Popoola Ahmed Adebayo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement?.classList.add('bg-slate-700');
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center -z-10">
                <Briefcase size={48} className="text-slate-600" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-center tracking-tight mb-2">POPOOLA AHMED ADEBAYO</h1>
            <p className="text-slate-400 text-center text-sm font-medium uppercase tracking-wider">
              AI-Augmented Creative Engineer
              <br/>
              <span className="text-xs normal-case text-slate-500 mt-1 block">Mechanical Engineering Undergraduate</span>
            </p>
          </div>

          <div className="space-y-8 flex-grow">
            {/* Contact Info */}
            <div>
              <h2 className="text-sm font-bold border-b border-slate-700 pb-2 mb-4 uppercase tracking-widest text-slate-400">Contact</h2>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <span>Ibadan, Nigeria</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <span>+234 815 340 9942</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <a href="mailto:Popoolaahmed16@gmail.com" className="hover:text-white transition-colors break-all">Popoolaahmed16@gmail.com</a>
                </li>
                <li className="flex items-start gap-3">
                  <Linkedin size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <a href="https://linkedin.com/in/ahmed-popoola-368bb4356" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors break-all">linkedin.com/in/ahmed-popoola-368bb4356</a>
                </li>
              </ul>
            </div>

            {/* Skills */}
            <div>
              <h2 className="text-sm font-bold border-b border-slate-700 pb-2 mb-4 uppercase tracking-widest text-slate-400">Skills</h2>
              
              <div className="mb-5">
                <h3 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Technical & Engineering</h3>
                <div className="flex flex-wrap gap-2">
                  {['AutoCAD', 'Mechanical Systems Integration', 'Fluid Mechanics', 'Sustainable & Solar Energy Systems'].map(skill => (
                    <span key={skill} className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1.5 rounded-md border border-slate-700">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <h3 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">AI & Modern Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {['AI Engineering principles', 'LLM Prompting (Claude)', 'Technical Research', 'Workflow Optimization'].map(skill => (
                    <span key={skill} className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1.5 rounded-md border border-slate-700">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Soft Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {['Problem Solving', 'Cross-Functional Collaboration', 'Project Leadership'].map(skill => (
                    <span key={skill} className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1.5 rounded-md border border-slate-700">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="md:w-2/3 print:w-[66.666667%] p-8 md:p-12 bg-white text-slate-800">
          
          {/* Profile Summary */}
          <section className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                <Briefcase size={22} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Professional Summary</h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-justify">
              Dedicated and detail-oriented Mechanical Engineering undergraduate at Kwara State University with a strong foundation in Artificial Intelligence and Machine Learning. Demonstrated ability to solve complex technical problems and work collaboratively in multidisciplinary team environments through innovative academic projects. Seeking a role to leverage my analytical and communication skills as an AI-Augmented Creative Engineer to add value to your company.
            </p>
          </section>

          {/* Education */}
          <section className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                <GraduationCap size={22} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Education</h2>
            </div>
            
            <div className="space-y-8">
              <div className="relative pl-6 border-l-2 border-slate-200">
                <div className="absolute w-3.5 h-3.5 bg-blue-500 rounded-full -left-[9px] top-1.5 ring-4 ring-white"></div>
                <h3 className="text-lg font-bold text-slate-900">Bachelor of Engineering (B.Eng.) in Mechanical Engineering</h3>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-slate-500 mb-3 mt-1">
                  <span className="font-semibold text-blue-600">Kwara State University | Ilorin, Nigeria</span>
                  <span className="hidden sm:inline text-slate-300">•</span>
                  <span className="flex items-center gap-1.5"><Calendar size={14}/> 2023 – Present</span>
                </div>
                <ul className="mt-2 space-y-2 text-slate-600 text-sm">
                  <li className="flex items-start gap-2"><ChevronRight size={16} className="text-blue-500 mt-0.5 shrink-0"/> <span><strong>GPA:</strong> 3.21</span></li>
                  <li className="flex items-start gap-2"><ChevronRight size={16} className="text-blue-500 mt-0.5 shrink-0"/> <span><strong>Relevant Coursework & Focus:</strong> AI Engineering, Fluid Mechanics, Mechanical Systems.</span></li>
                </ul>
              </div>

              <div className="relative pl-6 border-l-2 border-slate-200">
                <div className="absolute w-3.5 h-3.5 bg-slate-300 rounded-full -left-[9px] top-1.5 ring-4 ring-white"></div>
                <h3 className="text-lg font-bold text-slate-900">Science Department</h3>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-slate-500 mb-3 mt-1">
                  <span className="font-semibold text-slate-700">Command Day Secondary School | Ibadan, Nigeria</span>
                  <span className="hidden sm:inline text-slate-300">•</span>
                  <span className="flex items-center gap-1.5"><Calendar size={14}/> 2017 – 2022</span>
                </div>
                <ul className="mt-2 space-y-2 text-slate-600 text-sm">
                  <li className="flex items-start gap-2"><ChevronRight size={16} className="text-blue-500 mt-0.5 shrink-0"/> <span><strong>Grade:</strong> A+</span></li>
                </ul>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                <Wrench size={22} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Experience</h2>
            </div>

            <div className="relative pl-6 border-l-2 border-slate-200">
              <div className="absolute w-3.5 h-3.5 bg-blue-500 rounded-full -left-[9px] top-1.5 ring-4 ring-white"></div>
              <h3 className="text-lg font-bold text-slate-900">Industrial Trainee (3-Month SIWES Program)</h3>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-slate-500 mb-4 mt-1">
                <span className="font-semibold text-blue-600">Pacesetter Transport Services (PTS) | Ibadan, Oyo State</span>
              </div>
              <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <ChevronRight size={16} className="text-blue-500 mt-0.5 shrink-0"/>
                  <span>Gained hands-on exposure to the operations and maintenance of a mixed transportation fleet, including long-haul petrol buses and modern alternative-fuel vehicles (CNG-powered and hybrid).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight size={16} className="text-blue-500 mt-0.5 shrink-0"/>
                  <span>Assisted technical teams in workflows focused on enhancing fuel efficiency, reducing vehicle emissions, and maintaining high safety and reliability standards.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight size={16} className="text-blue-500 mt-0.5 shrink-0"/>
                  <span>Developed a strong understanding of fully integrated passenger delivery and logistics operations within a large-scale enterprise environment.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Projects */}
          <section className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                <Award size={22} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Academic & Personal Projects</h2>
            </div>

            <div className="relative pl-6 border-l-2 border-slate-200">
              <div className="absolute w-3.5 h-3.5 bg-blue-500 rounded-full -left-[9px] top-1.5 ring-4 ring-white"></div>
              <h3 className="text-lg font-bold text-slate-900">Solar-Powered Water Pumping System</h3>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-slate-500 mb-4 mt-1">
                <span className="font-semibold text-slate-700">School Project Week</span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span className="flex items-center gap-1.5"><Calendar size={14}/> Nov 2024 – Feb 2025</span>
              </div>
              <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <ChevronRight size={16} className="text-blue-500 mt-0.5 shrink-0"/>
                  <span>Led the design and fabrication of an affordable, solar-powered water pumping system aimed at improving water access in rural communities.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight size={16} className="text-blue-500 mt-0.5 shrink-0"/>
                  <span>Applied core principles of fluid mechanics, solar energy conversion, and mechanical systems integration.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight size={16} className="text-blue-500 mt-0.5 shrink-0"/>
                  <span>Successfully developed a functional prototype capable of lifting water from shallow wells to storage tanks, demonstrating practical problem-solving and sustainable design capabilities.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Conferences */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                <Award size={22} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Conferences & Professional Development</h2>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-1">The Nigerian Institution of Mechanical Engineers (NiMechE)</h3>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-slate-500 mb-4">
                <span className="font-semibold text-blue-600">Attendee: 38th International Conference and AGM</span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span className="flex items-center gap-1.5"><Calendar size={14}/> Oct 2025</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong className="text-slate-800">Theme:</strong> "Promoting Sustainable Blue Economy Through Technological Advancement - The Mechanical Engineering Perspectives"
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
