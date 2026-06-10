import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const ApplyNow = ({ userId }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { scholarshipId } = useParams();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `http://localhost:8000/api/scholarships/apply/${scholarshipId}`,
        { ...data, userId }
      );
      if (response.status === 201) {
        toast.success('Application submitted successfully!');
        navigate('/upload');
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'An error occurred. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const field = (id, label, type = 'text', required = true, opts = {}) => (
    <div className="w-full">
      <label htmlFor={id} className="block text-gray-700">{label}{!required && ' (Optional)'}</label>
      <input
        id={id}
        type={type}
        {...register(id, required ? { required: `${label} is required` } : {})}
        className="w-full p-3 mt-2 border border-gray-300 rounded-md"
        {...opts}
      />
      {errors[id] && <p className="text-red-500 text-sm">{errors[id].message}</p>}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-24">
      <h1 className="text-3xl font-semibold text-center text-gray-800 mb-6">Apply for Scholarship</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex space-x-4">
          {field('firstName', 'First Name')}
          {field('lastName', 'Last Name')}
        </div>

        {field('fatherName', "Father's Name")}

        <div className="flex space-x-4">
          {field('aadharNumber', 'Aadhar Number')}
          {field('panNumber', 'PAN Number')}
        </div>

        <div className="flex space-x-4">
          {field('tenthPercentage', '10th Percentage', 'number')}
          {field('twelfthPercentage', '12th Percentage', 'number')}
        </div>

        <div className="flex space-x-4">
          {field('ugPercentage', 'UG Percentage', 'number', false)}
          {field('pgPercentage', 'PG Percentage', 'number', false)}
        </div>

        <div className="flex space-x-4">
          {field('bankAccount', 'Bank Account Number')}
          {field('ifscCode', 'IFSC Code')}
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 disabled:opacity-60"
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Apply Now'}
        </button>
      </form>
    </div>
  );
};

export default ApplyNow;
