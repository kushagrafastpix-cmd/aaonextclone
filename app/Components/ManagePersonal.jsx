'use client'
import React from 'react'
import { useRouter } from 'next/navigation';


function Page() {
  const router = useRouter();
  const [form, setForm] = React.useState({
    age: '24',
    gender: 'male'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Details Updated Successfully");
    router.push('/'); 
  };

  return (
    <div className='account-management-form'>
      <h2>Manage Personal Details</h2>
      <form onSubmit={handleSubmit} className='form-update'>
        <label>
          Age:
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            className='update-form-input'
            min="0"
            required
          />
        </label>
        <label>
            Gender:
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className='update-form-input'
              required
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
        </label>
        <button type="submit" className='form-update-button'>
          Update
        </button>
      </form>
    </div>
  );
}

export default Page