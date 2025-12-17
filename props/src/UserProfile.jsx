import UserInfo from './UserInfo';
const UserProfile = () => {
  // Data stored in the parent
  const userData = {
    name: "Alex Johnson",
    age: 28
  };
  return (
    <div style={{ padding: '20px' }}>
      <h1>Parent Component</h1>
      {/* Passing data to Child via props */}
      <UserInfo name={userData.name} age={userData.age} />
    </div>
  );
};
export default UserProfile;