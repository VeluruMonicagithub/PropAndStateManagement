import UserProfile from './UserProfile'; // 1. Import the Parent
function App() {
  return (
    <div>
      <h1>My User App</h1>
      <UserProfile /> {/* 2. Render the Parent here */}
    </div>
  );
}
export default App;