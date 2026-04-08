import React, { useState } from 'react';
import { Bot, Cloud, Database, Server, Loader2, CheckCircle, SearchCode } from 'lucide-react';
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

function App() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedApp, setGeneratedApp] = useState(null);
  const [isDeploying, setIsDeploying] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt) return;

    setIsGenerating(true);
    setGeneratedApp(null);
    try {
      const response = await api.post('/generate', { prompt });
      setGeneratedApp(response.data.project);
    } catch (error) {
      console.error(error);
      alert('Failed to generate application. Make sure the backend and DB are running.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDeploy = async () => {
    if (!generatedApp) return;
    setIsDeploying(true);
    try {
      const response = await api.post(`/deploy/${generatedApp._id}`);
      alert(`Deployment successful! S3 URL: ${response.data.bucketUrl}`);
    } catch (error) {
      console.error(error);
      alert('Failed to deploy to AWS. Check credentials.');
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div className="min-h-screen font-sans bg-[#F2F3F3] text-[#16191F]">
      {/* AWS Console Header */}
      <header className="bg-[#232F3E] text-white border-b border-[#16191F] top-0 sticky z-10 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded shrink-0 bg-[#FF9900] flex items-center justify-center">
              <Cloud className="w-5 h-5 text-[#232F3E]" />
            </div>
            <h1 className="text-xl font-bold tracking-wide">SERVICESELECTOR</h1>
          </div>
          <nav className="flex gap-6 text-sm font-medium text-gray-300">
            <a href="#" className="hover:text-white transition">Services</a>
            <a href="#" className="hover:text-white transition">Deployments</a>
            <a href="#" className="hover:text-white transition">Account</a>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        <section className="mb-10">
          <h2 className="text-3xl font-light mb-2">Design your Architecture</h2>
          <p className="text-gray-600 text-sm">Enter your application requirements and our AI agent will map it automatically to the native AWS configuration.</p>
        </section>

        {/* Input Panel (styled like AWS Management Console card) */}
        <section className="bg-white border border-[#D5DBDB] shadow-sm mb-12">
          <div className="bg-[#FAFAFA] border-b border-[#D5DBDB] px-6 py-4 flex items-center gap-2">
            <Bot className="w-5 h-5 text-gray-600" />
            <h3 className="font-bold text-[#16191F]">Configuration Parameters</h3>
          </div>
          <form onSubmit={handleGenerate} className="px-6 py-6">
            <label className="block text-sm font-bold text-[#16191F] mb-1" htmlFor="prompt">Application Requirements <span className="text-[#D13212]">*</span></label>
            <p className="text-xs text-gray-500 mb-3">Provide natural language requirements for what you want to build using standard AWS services.</p>
            <textarea
              id="prompt"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., A highly available Node.js REST API with a React frontend spanning across S3 and CloudFront..."
              className="w-full bg-white border border-[#879596] rounded p-3 text-[#16191F] placeholder:text-gray-400 focus:outline-none focus:border-[#0073BB] focus:ring-1 focus:ring-[#0073BB] mb-4 transition"
            />
            <div className="flex justify-end border-t border-[#D5DBDB] pt-4 mt-2">
              <button 
                type="submit" 
                disabled={isGenerating || !prompt}
                className="bg-[#FF9900] hover:bg-[#E88C00] text-[#141E27] font-bold py-2 px-5 rounded flex items-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed border border-[#D57D00]"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <SearchCode className="w-4 h-4" />}
                {isGenerating ? 'Mapping Architecture...' : 'Generate AWS Architecture'}
              </button>
            </div>
          </form>
        </section>

        {/* Output Panel */}
        {generatedApp && (
          <section className="bg-white border border-[#D5DBDB] shadow-sm mb-12 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="bg-[#FAFAFA] border-b border-[#D5DBDB] px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-[#16191F]">Generated Blueprint: {generatedApp.name}</h3>
              <span className="px-2 py-1 bg-[#E7F4E5] text-[#127F29] border border-[#127F29] rounded text-xs font-bold flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Validated
              </span>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Tech Stack Boxes */}
                <div className="border border-[#D5DBDB] p-4 rounded bg-gray-50">
                   <h4 className="font-bold text-sm text-[#0073BB] mb-2 border-b border-[#D5DBDB] pb-2 flex items-center gap-2"><Server className="w-4 h-4"/> Frontend App</h4>
                   <p className="text-sm text-[#16191F]">{generatedApp.architecture.frontendStack}</p>
                </div>
                <div className="border border-[#D5DBDB] p-4 rounded bg-gray-50">
                   <h4 className="font-bold text-sm text-[#0073BB] mb-2 border-b border-[#D5DBDB] pb-2 flex items-center gap-2"><Server className="w-4 h-4"/> Backend App</h4>
                   <p className="text-sm text-[#16191F]">{generatedApp.architecture.backendStack}</p>
                </div>
                <div className="border border-[#D5DBDB] p-4 rounded bg-gray-50">
                   <h4 className="font-bold text-sm text-[#0073BB] mb-2 border-b border-[#D5DBDB] pb-2 flex items-center gap-2"><Cloud className="w-4 h-4"/> AWS Native Services</h4>
                   <p className="text-sm text-[#16191F]">{generatedApp.architecture.services?.join(', ')}</p>
                </div>
              </div>

              <div className="border border-[#D5DBDB] rounded p-4 mb-8 bg-[#F9F9F9]">
                 <h4 className="font-bold text-sm text-[#16191F] mb-3 flex items-center gap-2">
                   <Database className="w-4 h-4 text-[#879596]" /> Database Mapping
                 </h4>
                 <p className="text-sm text-[#545B64] leading-relaxed">
                   {generatedApp.architecture.databaseSchema}
                 </p>
              </div>

              <div className="flex border-t border-[#D5DBDB] pt-6 bg-[#FAFAFA] -mx-6 -mb-6 px-6 pb-6">
                <button 
                  onClick={handleDeploy}
                  disabled={isDeploying}
                  className="bg-[#0073BB] hover:bg-[#005282] text-white font-bold py-2 px-5 rounded flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed border border-[#004B76]"
                >
                  {isDeploying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Cloud className="w-4 h-4" />}
                  {isDeploying ? 'Provisioning Infrastructure...' : 'Deploy to AWS'}
                </button>
                <div className="text-xs text-[#545B64] font-medium ml-4 mt-3">
                  This action will provision real infrastructure to your AWS account using your configured credentials. 
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
