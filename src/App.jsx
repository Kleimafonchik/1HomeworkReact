import './App.css'
import Berserk from './assets/berserk.jpg'


function Header1() {
  return (
    <header>
      <div className="header-item" id='one'>
        <h1>Улюблений фiльм</h1>
      </div>
      <div className="header-item">
        <h1>Персональна сторiнка</h1>
      </div>
    </header>
  )
}

function Index1({ name }) { //тут я мiг зробити просто через пропс, або через деструкторiзацiю, з пропсами я би просто назвав пропс props, та юзав в h1 props.name
  return (
    <div className='sec1'>
      <h1>{name}</h1>
      <img src={Berserk} alt="Berserk" />
      <h2>Режисер: <span>Kentaro Miura</span></h2>
      <h3>Рiк випуску: 1990</h3>
    </div>
  )
}

function App() {
  return (
    <>
      <Header1 />
      <Index1 name="Berserk" />
    </>
  )
}


export default App
