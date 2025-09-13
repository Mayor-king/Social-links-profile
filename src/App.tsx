import './App.css'

function App() {
  return (
    <div className='profile-card'>
      <img src="/src/assets/images/avatar-jessica.jpeg" alt="Profile picture" className='avatar'/>
      
      <h1>Jessica Randall</h1>
      <p className='location'>London, United Kigdom</p>
      <p className='description'>"Front-end developer and avid reader."</p>

      <div className='links'>
        <a href="#">GitHub</a>
        <a href="#">Frontend Mentor</a>
        <a href="#">LinkedIn</a>
        <a href="#">Twitter</a>
        <a href="#">Instagram</a>
      </div>
    </div>
  )
}

export default App
