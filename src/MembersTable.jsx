import React, { useEffect, useState } from "react";

function MembersTable() {

  const [members, setMembers] = useState([]);

  // Fetch data from Mock API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        // Take only first 10 members
        setMembers(data.slice(0, 10));
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div>
      <h2>Members Details</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>City</th>
          </tr>
        </thead>

        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>{member.id}</td>
              <td >{member.name}</td>
              <td>{member.email}</td>
              <td>{member.phone}</td>
              <td>{member.address.city}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
} 


export default MembersTable;