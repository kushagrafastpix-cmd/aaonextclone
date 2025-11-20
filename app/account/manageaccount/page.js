'use client'
import React from 'react'
import { useRouter } from 'next/navigation';


function Page() {
  const router = useRouter();
  const [form, setForm] = React.useState({
    name: 'Kushagra Agrawal',
    email: 'kushagra.fastpix@gmail.com',
    age: '24',
    phone: '9238474389'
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
      <h2>Manage Account</h2>
      <form onSubmit={handleSubmit} className='form-update'>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className='update-form-input'
            required
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className='update-form-input'
            required
          />
        </label>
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
          Phone No.:
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className='update-form-input'
            pattern="[0-9]{10}"
            required
          />
        </label>
        <button type="submit" className='form-update-button'>
          Update
        </button>
      </form>
    </div>
  );
}

export default Page