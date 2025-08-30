import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';

const Predictions = () => {
  const [predictions, setPredictions] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('current');

  useEffect(() => {
    fetchPredictions();
    fetchPredictionHistory();
  }, []);

  const fetchPredictions = async () => {
    try {
  const response = await api.get('/api/predictions');
      setPredictions(response.data);
    } catch (error) {
      console.error('Error fetching predictions:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPredictionHistory = async () => {
    try {
  const response = await api.get('/api/predictions/history');
      setHistory(response.data);
    } catch (error) {
      console.error('Error fetching prediction history:', error);
    }
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'high': return 'bg-red-100 border-red-400 text-red-700';
      case 'medium': return 'bg-yellow-100 border-yellow-400 text-yellow-700';
      case 'low': return 'bg-green-100 border-green-400 text-green-700';
      default: return 'bg-gray-100 border-gray-400 text-gray-700';
    }
  };

  if (loading) {
    return <div className="text-center">Loading predictions...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Health Predictions</h1>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex -mb-px">
          <button
            onClick={() => setActiveTab('current')}
            className={`mr-8 py-4 px-1 text-sm font-medium ${
              activeTab === 'current'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Current Predictions
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-4 px-1 text-sm font-medium ${
              activeTab === 'history'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Prediction History
          </button>
        </nav>
      </div>

      {activeTab === 'current' ? (
        <div>
          {predictions.length === 0 ? (
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h2 className="text-xl font-semibold mb-4">No predictions available</h2>
              <p>Add more health logs to get personalized predictions and insights.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {predictions.map((prediction, index) => (
                <div
                  key={index}
                  className={`border-l-4 p-4 rounded ${getRiskColor(prediction.risk_level)}`}
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      {prediction.risk_level === 'high' && (
                        <span className="text-red-500">⚠️</span>
                      )}
                      {prediction.risk_level === 'medium' && (
                        <span className="text-yellow-500">ℹ️</span>
                      )}
                      {prediction.risk_level === 'low' && (
                        <span className="text-green-500">✅</span>
                      )}
                    </div>
                    <div className="ml-3">
                      <p className="text-sm">{prediction.prediction_text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          {history.length === 0 ? (
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h2 className="text-xl font-semibold mb-4">No prediction history</h2>
              <p>Your past predictions will appear here.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {history.map((prediction) => (
                <div key={prediction.id} className="bg-white p-4 rounded-lg shadow-md">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm text-gray-500">
                      {new Date(prediction.date).toLocaleDateString()}
                    </span>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        prediction.risk_level === 'high'
                          ? 'bg-red-100 text-red-800'
                          : prediction.risk_level === 'medium'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {prediction.risk_level}
                    </span>
                  </div>
                  <p>{prediction.prediction_text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-6">
        <button
          onClick={fetchPredictions}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Refresh Predictions
        </button>
      </div>
    </div>
  );
};

export default Predictions;