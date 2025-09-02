'use client';

import { useState, useEffect } from 'react';

export default function AutomationTester() {
  const [isClient, setIsClient] = useState(false);
  const [automation, setAutomation] = useState(null);
  const [config, setConfig] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState([]);
  const [logs, setLogs] = useState([]);
  const [targetUrl, setTargetUrl] = useState('');
  const [selectedConfig, setSelectedConfig] = useState('cautious');
  const [customFormData, setCustomFormData] = useState({
    email: 'test@example.com',
    password: 'password123',
    name: 'John Doe',
    phone: '123-456-7890',
    address: '123 Main St'
  });

  useEffect(() => {
    setIsClient(true);
    initializeAutomation();
  }, []);

  const initializeAutomation = async () => {
    try {
      if (typeof window !== 'undefined') {
        const { default: ScreenAutomation } = await import('../utils/ScreenAutomation');
        const { default: AutomationConfig } = await import('../utils/AutomationConfig');
        
        const configManager = AutomationConfig.createPresetConfigs();
        setConfig(configManager);
        
        const automationInstance = new ScreenAutomation();
        setAutomation(automationInstance);
        
        addLog('Automation system initialized');
      }
    } catch (error) {
      addLog(`Error initializing automation: ${error.message}`, 'error');
    }
  };

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { timestamp, message, type }]);
  };

  const startAutomation = async () => {
    if (!automation || !config) {
      addLog('Automation not initialized', 'error');
      return;
    }

    if (!targetUrl) {
      addLog('Please enter a target URL', 'error');
      return;
    }

    setIsRunning(true);
    setResults([]);
    addLog('Starting automation...');

    try {
      const success = await automation.init();
      if (!success) {
        throw new Error('Failed to initialize browser');
      }
      addLog('Browser initialized');

      await automation.navigateTo(targetUrl);
      addLog(`Navigated to ${targetUrl}`);

      const configData = config.getConfig(selectedConfig);
      configData.formData = { ...configData.formData, ...customFormData };
      
      const actions = await automation.autoInteract(configData);
      setResults(actions);
      
      addLog(`Automation completed. Performed ${actions.length} actions`);
      
      actions.forEach(action => {
        if (action.type === 'fill') {
          addLog(`Filled ${action.result.length} form fields`);
        } else if (action.type === 'click') {
          addLog(`Clicked: ${action.element.textContent || action.element.tagName}`);
        }
      });

    } catch (error) {
      addLog(`Automation error: ${error.message}`, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  const stopAutomation = async () => {
    if (automation) {
      await automation.close();
      addLog('Automation stopped');
    }
    setIsRunning(false);
  };

  const takeScreenshot = async () => {
    if (!automation) {
      addLog('Automation not initialized', 'error');
      return;
    }

    try {
      const filename = await automation.takeScreenshot();
      addLog(`Screenshot saved: ${filename}`);
    } catch (error) {
      addLog(`Screenshot error: ${error.message}`, 'error');
    }
  };

  const detectElements = async () => {
    if (!automation) {
      addLog('Automation not initialized', 'error');
      return;
    }

    try {
      const elements = await automation.detectElements();
      addLog(`Detected ${elements.length} interactive elements`);
      setResults([{ type: 'detection', elements }]);
    } catch (error) {
      addLog(`Detection error: ${error.message}`, 'error');
    }
  };

  const clearLogs = () => {
    setLogs([]);
  };

  if (!isClient) {
    return <div>Loading automation tools...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Automation Settings
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Target URL
              </label>
              <input
                type="url"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Configuration Preset
              </label>
              <select
                value={selectedConfig}
                onChange={(e) => setSelectedConfig(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="cautious">Cautious (Safe)</option>
                <option value="formFiller">Form Filler Only</option>
                <option value="buttonClicker">Button Clicker Only</option>
                <option value="fullAuto">Full Auto (Aggressive)</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Custom Form Data
          </h3>
          
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Name"
              value={customFormData.name}
              onChange={(e) => setCustomFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <input
              type="email"
              placeholder="Email"
              value={customFormData.email}
              onChange={(e) => setCustomFormData(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <input
              type="text"
              placeholder="Phone"
              value={customFormData.phone}
              onChange={(e) => setCustomFormData(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-4 flex-wrap">
        <button
          onClick={startAutomation}
          disabled={isRunning || !targetUrl}
          className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {isRunning ? 'Running...' : 'Start Automation'}
        </button>
        
        <button
          onClick={stopAutomation}
          disabled={!isRunning}
          className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          Stop
        </button>
        
        <button
          onClick={detectElements}
          disabled={isRunning}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Detect Elements
        </button>
        
        <button
          onClick={takeScreenshot}
          disabled={isRunning}
          className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          Screenshot
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Automation Log
            </h3>
            <button
              onClick={clearLogs}
              className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              Clear
            </button>
          </div>
          
          <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4 h-64 overflow-y-auto">
            {logs.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">No logs yet...</p>
            ) : (
              <div className="space-y-1">
                {logs.map((log, index) => (
                  <div
                    key={index}
                    className={`text-sm ${
                      log.type === 'error'
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <span className="text-gray-500 dark:text-gray-400">[{log.timestamp}]</span>{' '}
                    {log.message}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Results
          </h3>
          
          <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-4 h-64 overflow-y-auto">
            {results.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">No results yet...</p>
            ) : (
              <div className="space-y-2">
                {results.map((result, index) => (
                  <div key={index} className="text-sm">
                    {result.type === 'fill' && (
                      <div className="text-green-600 dark:text-green-400">
                        ✓ Filled {result.result.length} form fields
                      </div>
                    )}
                    {result.type === 'click' && (
                      <div className="text-blue-600 dark:text-blue-400">
                        ↗ Clicked: {result.element.textContent || result.element.tagName}
                      </div>
                    )}
                    {result.type === 'detection' && (
                      <div className="text-purple-600 dark:text-purple-400">
                        🔍 Found {result.elements.length} interactive elements
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
              Important Usage Notes
            </h3>
            <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
              <ul className="list-disc pl-5 space-y-1">
                <li>This tool opens a real browser window for automation</li>
                <li>Only use on websites you own or have permission to automate</li>
                <li>Be mindful of rate limits and respectful automation practices</li>
                <li>The automation runs on the server side, not in this browser tab</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}