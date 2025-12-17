const UserInfo = ({ name, age }) => {
  return(
    <div style={{ 
      border: '2px solid #4CAF50', 
      padding: '1rem', 
      borderRadius: '10px',
      backgroundColor: '#f0fff0' 
    }}>
      <h2>User Profile Details</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Age:</strong> {age} years old</p>
    </div>
  );
};
export default UserInfo;