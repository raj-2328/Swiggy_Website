import React, { useEffect, useState } from "react";
import '../syle/employe.css'; 
import Shimmer from "./Shimmer";

const Contact = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch('https://dummyjson.com/users');
        const data = await response.json();
        setEmployees(data.users); // ✅ Correct: data.users, not data.data
      } catch (error) {
        console.error("Error fetching employees:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);
  console.log(employees)

  if (loading) return <div>Loading employees...</div>;


  const filteredEmployees = employees.filter(emp =>
    `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(search.toLowerCase())
  );

  return employees.length === 0 ? (
    <Shimmer />
  ) : (
    <div>
      <h1>Employee List</h1>

      <input
        type="search"
        placeholder="Search by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Name</th><th>Age</th><th>Email</th><th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.firstName} {emp.lastName}</td>
                <td>{emp.age}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="4">No employees found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Contact;
