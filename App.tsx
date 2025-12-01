
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ResultsView from './components/ResultsView';
import { PipelineState, HistoryItem } from './types';
import { generateId } from './utils';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [pipelineResult, setPipelineResult] = useState<PipelineState['data'] | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('qa_history');
    return saved ? JSON.parse(saved) : [];
  });

  const handlePipelineComplete = (data: PipelineState['data']) => {
    setPipelineResult(data);
    
    // Save to history
    if (data.specModel && data.insightsReport && data.simulationReport) {
      const newItem: HistoryItem = {
        id: generateId(),
        date: new Date().toLocaleDateString(),
        projectName: data.specModel.projectName || 'Untitled Project',
        riskScore: data.insightsReport.riskScore,
        passedCount: data.simulationReport.summary.passed,
        totalCount: data.simulationReport.summary.total,
      };
      
      const newHistory = [newItem, ...history];
      setHistory(newHistory);
      localStorage.setItem('qa_history', JSON.stringify(newHistory));
    }
  };

  return (
    <Layout activeTab={activeTab} onChangeTab={(t) => {
        setActiveTab(t);
        if(t === 'dashboard') setPipelineResult(null); 
    }}>
      {activeTab === 'dashboard' && !pipelineResult && (
        <Dashboard onPipelineComplete={handlePipelineComplete} />
      )}
      
      {activeTab === 'dashboard' && pipelineResult && (
        <ResultsView data={pipelineResult} onBack={() => setPipelineResult(null)} />
      )}

      {activeTab === 'history' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white">Execution History</h2>
          <div className="grid gap-4">
            {history.length === 0 ? (
              <p className="text-gray-500">No history found. Run a pipeline to see results here.</p>
            ) : (
              history.map(item => (
                <div key={item.id} className="bg-gray-800 p-6 rounded-lg border border-gray-700 flex justify-between items-center hover:bg-gray-750 transition-colors">
                  <div>
                    <h3 className="font-bold text-lg text-white">{item.projectName}</h3>
                    <p className="text-gray-400 text-sm">{item.date}</p>
                  </div>
                  <div className="flex space-x-8 text-right">
                    <div>
                      <p className="text-xs text-gray-500 uppercase">Risk Score</p>
                      <p className={`font-bold ${item.riskScore > 50 ? 'text-red-400' : 'text-green-400'}`}>{item.riskScore}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase">Pass Rate</p>
                      <p className="font-bold text-blue-400">{Math.round((item.passedCount / item.totalCount) * 100)}%</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
