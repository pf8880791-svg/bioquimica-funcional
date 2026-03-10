import React, { useState, useEffect } from 'react';

const App = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [errors, setErrors] = useState({});

    // Form validation function
    const validate = () => {
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/
            ^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$
        /.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.password) newErrors.password = 'Password is required';
        return newErrors;
    };

    useEffect(() => {
        const existingErrors = validate();
        setErrors(existingErrors);
    }, [formData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length === 0) {
            // Handle successful submission
            alert('Form submitted successfully!');
            // You can add additional logic to send data to a server here
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <div aria-live="polite" role="alert">
            <h1>Registration Form</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        aria-invalid={errors.name ? 'true' : 'false'}
                    />
                    {errors.name && <span role="alert">{errors.name}</span>}
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        aria-invalid={errors.email ? 'true' : 'false'}
                    />
                    {errors.email && <span role="alert">{errors.email}</span>}
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        value={formData.password} 
                        onChange={handleChange} 
                        aria-invalid={errors.password ? 'true' : 'false'}
                    />
                    {errors.password && <span role="alert">{errors.password}</span>}
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
};

export default App;