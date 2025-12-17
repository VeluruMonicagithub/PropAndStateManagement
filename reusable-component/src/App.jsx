import MessageCard from './Messagecard';
function App(){
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>My Message Board</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        <MessageCard 
          title="Welcome" 
          message="Thanks for joining our platform today!" 
        />
        <MessageCard 
          title="Update Available" 
          message="Version 2.0 is now live. Check out the new features." 
        />
        <MessageCard 
          title="Reminder" 
          message="Don't forget to submit your assignment by Friday." 
        />
        <MessageCard 
          title="Success" 
          message="Your profile has been successfully updated." 
        />
      </div>
    </div>
  );
}
export default App;