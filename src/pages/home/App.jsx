import './App.css'
import Header from '../../components/Header/Header'
import Input from '../../components/Input/Input'
import Button from '../../components/Button/Button'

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
        <div className='perfil'>
          <img src="" alt="" />
          <h3>Nome</h3>
          <p>Descrição</p>
        </div>
      </div>
    </>
  )
}
export default App