import './App.css'
import Header from '../../components/Header/Header'
import Input from '../../components/Input/Input'
import Button from '../../components/Button/Button'
import Profile from '../../components/Profile/Profile'
import RepoBox from '../../components/RepoBox/RepoBox'
import { useState } from 'react'

function App() {
  const [user, setUser] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [repos, setRepos] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGetData = async () => {
    if (!user.trim()) return; // Verifica se não está vazio

    setLoading(true);

    try {
      // Faz ambas as requisições em paralelo
      const [userResponse, reposResponse] = await Promise.all([
        fetch(`https://api.github.com/users/${user}`),
        fetch(`https://api.github.com/users/${user}/repos`)
      ]);

      const newUser = await userResponse.json();
      const newRepos = await reposResponse.json();

      // Verifica se o usuário existe
      if (newUser.message === "Not Found") {
        alert("Usuário não encontrado!");
        setCurrentUser(null);
        setRepos(null);
        return;
      }

      // Atualiza estado do usuário
      if (newUser) {
        const { avatar_url, name, bio, login } = newUser;
        setCurrentUser({ avatar_url, name, bio, login });
      }

      // Atualiza estado dos repositórios
      if (newRepos && Array.isArray(newRepos)) {
        const formattedRepos = newRepos.map((repo) => ({
          id: repo.id,
          name: repo.name,
          description: repo.description,
        }));
        setRepos(formattedRepos);
        console.log(`${formattedRepos.length} repositórios carregados`);
      }

    } catch (error) {
      console.error('Erro ao buscar dados:', error);
      setCurrentUser(null);
      setRepos(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header></Header>
      <div className='conteudo'>
        <div className='background-logo'></div>
        <div className="campoDeBusca">
          <Input value={user} onChange={event => setUser(event.target.value)}></Input>
          <Button onClick={handleGetData} disabled={loading}>
            {loading ? 'Buscando...' : 'Buscar'}
          </Button>
        </div>
       
        {loading && <p className='loading-feedback'>Carregando...</p>}
        {
          currentUser && currentUser.name && (
            <Profile user={user} avatar_url={currentUser.avatar_url} name={currentUser.name} bio={currentUser.bio}></Profile>
          )}
        {repos && repos.length >=0 && (<h2>Repositórios</h2>)}
        {
          repos && repos.map((element, index) => (
            <RepoBox
              key={element.id}
              title={element.name}
              description={element.description}
            />
          ))
        }
        {repos && repos.length === 0 && (
          <p>Nenhum repositório encontrado para este usuário.</p>
        )}
      </div>
    </>
  )
}
export default App