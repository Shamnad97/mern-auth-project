import React, { useState } from 'react';
import API from "../api/api";
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        designation: "Job Finder"
    });

    const [error, setError] = useState("");
    const navigate = useNavigate();

    const change = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    }

    const submit = async (e) => {
        e.preventDefault();
        try{
            await API.post("/auth/register", form);
            alert("Registration Successful, Please Login");
            navigate("/login");
        } catch (error) {
            setError(error.response.data.message);
        }
    };

    return (
        <div style = {{ maxWidth: "400px", margin: "auto" }}>
            <h2>Register</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={submit}>
                <input name ="name" placeholder="Name" value={form.name} onChange={change} required /><br /><br />
                <input name ="email" type="email" placeholder="Email" onChange={change} required /><br /><br />
                <input name ="phone" placeholder="Phone" onChange={change} required /><br /><br />
                <select name="designation" onChange={change}>
                    <option value="Job Finder">Job Finder</option>
                    <option value="Job Provider">Job Provider</option>
                </select>
                <br /><br />
                <input name="password" type="password" placeholder="Password" onChange={change} required /><br /><br />
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;
