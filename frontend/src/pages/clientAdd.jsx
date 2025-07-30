
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";

const ClientAdd = () => {
  const [client, setClient] = useState({ name: "", email: "", phone: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  const handleChange = (e) => {
    setClient({ ...client, [e.target.name]: e.target.value });
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/clients/", client, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("client created ");
      navigate("/clients");
    } catch (error) {
      console.error("Error creating client", error);
      setMessage("Failed to create client.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Add New Client</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="client Name"
          id="name"
          name="name"
          value={client.name}
          onChange={handleChange}
          placeholder="Client Name"
          required
        />
        <Input
          label="Client Email"
          id="email"
          name="email"
          type="email"
          value={client.email}
          onChange={handleChange}
          placeholder="Client Email"
          required
        />
        <Input
          label="Client Phone"
          id="phone"
          name="phone"
          value={client.phone}
          onChange={handleChange}
          placeholder="Client Phone"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add Client
        </button>
      </form>
      {message && (
        <p
          className={`mt-4 text-center text-sm ${
            message.includes("success") ? "text-green-500" : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default ClientAdd;
