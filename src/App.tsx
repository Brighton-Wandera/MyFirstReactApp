import './App.css'
import SuperHero from './components/superHero'

//Functions
function MovieCard({title,year,reaction}:{title:string,year:number,reaction:string}){
  return(
    <div style={{
      margin: '10px',
      padding: '15px',
      color: '#000',
      backgroundColor: '#f0fff0'
    }}>
      <h3>{reaction} {title}</h3>
      <p>Released in: {year}</p>
      <p>That's {2025 - year} years ago</p>
    </div>
  )
}

function HobbyList(){
  const hobbies =['Gaming', 'Reading', 'Cycling', 'Cooking']

  return(
    <div style={{
      margin: '20px 0'
    }}>
      <h3>Popular Hobbies</h3>
      <ul>
        {
          hobbies.map((hobby)=>(
            <li key={hobby}>{hobby}</li>
          ))
        }
      </ul>
    </div>
  )
}

function App() {
  //define variables
  //jsx with variables
  const studentName = 'fuuture React Developer'
  const currentYear = new Date().getFullYear()
  const welcomeMessage = 'Welcome to your First React Advrnture!'
  const excitementLevel = '100%'

  return (
    <>

    <h1>Hello React World</h1>

    <div className='card'>
      <h2>JSX Templating Magic</h2>
      <p>{welcomeMessage}</p>
      <p>Hello there, {studentName} ! {excitementLevel}</p>
      <p>It's {currentYear} and you are learning react</p>

      <p>2+2 = {2+2} (Yes wecan do math in jsx)</p>
    </div>

{/* Components with Props */}
    <div className='card'>
      <h2>Movie Collection</h2>
      <MovieCard title='The Matrix' year={1999} reaction='Nice'/>
      <MovieCard title='Toy story' year={2004} reaction='Good'/>
      <MovieCard title='The Spider Man' year={2002} reaction='Lit'/>
    </div>

    {/* Render HobbyList */}
    <div className='card'>
      <HobbyList/>
    </div>
    
    <div className='card'>
    <SuperHero name='Spider-Man' power='Web-Slinging' color='red' age={23}/>
    <SuperHero name='Blank_panter' power='Vibranian_suit' color='blue' age={32}/>
    </div>

    </> 
  )
}

export default App
