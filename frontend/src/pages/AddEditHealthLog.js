import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axiosConfig';

const AddEditHealthLog = () => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    sleep_hours: '',
    calories_intake: '',
    water_intake: '',
    steps: '',
    mood: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      fetchHealthLog();
    }
  }, [id]);

  const fetchHealthLog = async () => {
    try {
  const response = await api.get(`/api/health-logs/${id}`);
      const log = response.data;
      
      setFormData({
        date: log.date,
        sleep_hours: log.sleep_hours || '',
        calories_intake: log.calories_intake || '',
        water_intake: log.water_intake || '',
        steps: log.steps || '',
        mood: log.mood || ''
      });
    } catch (error) {
      console.error('Error fetching health log:', error);
      setError('Failed to load health log');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setError('');
      setLoading(true);
      
      if (isEdit) {
  await api.put(`/api/health-logs/${id}`, formData);
      } else {
  await api.post('/api/health-logs', formData);
      }
      
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to save health log');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {isEdit ? 'Edit Health Log' : 'Add Health Log'}
      </h2>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="date">
            Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="sleep_hours">
            Sleep Hours
          </label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="24"
            id="sleep_hours"
            name="sleep_hours"
            value={formData.sleep_hours}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="calories_intake">
            Calories Intake
          </label>
          <input
            type="number"
            min="0"
            id="calories_intake"
            name="calories_intake"
            value={formData.calories_intake}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="water_intake">
            Water Intake (ml)
          </label>
          <input
            type="number"
            min="0"
            id="water_intake"
            name="water_intake"
            value={formData.water_intake}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="steps">
            Steps
          </label>
          <input
            type="number"
            min="0"
            id="steps"
            name="steps"
            value={formData.steps}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="mood">
            Mood
          </label>
          <select
            id="mood"
            name="mood"
            value={formData.mood}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          >
            <option value="">Select Mood</option>
            <option value="happy">Happy</option>
            <option value="neutral">Neutral</option>
            <option value="sad">Sad</option>
            <option value="stressed">Stressed</option>
            <option value="energetic">Energetic</option>
          </select>
        </div>
        
        <div className="flex items-center justify-between">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
          >
            {loading ? 'Saving...' : (isEdit ? 'Update Log' : 'Add Log')}
          </button>
        </div>
        
        <div className="mt-4">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEditHealthLog;