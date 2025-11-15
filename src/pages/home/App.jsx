import './App.css'
import Header from '../../components/Header/Header'
import Input from '../../components/Input/Input'
import Button from '../../components/Button/Button'
import Profile from '../../components/Profile/Profile'

function App() {
  return (
    <>
      <Header></Header>
      <div className='conteudo'>
        <div className='background-logo'></div>
        <div className="campoDeBusca">
          <Input></Input>
          <Button></Button>
        </div>
        <hr/>
        <Profile></Profile>
        <hr/>
        <h2>Repositórios</h2>
      </div>
    </>
  )
}
export default App