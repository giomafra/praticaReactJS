// Importa o arquivo de estilos CSS para o componente App
import './App.css'

// Importa o componente Placar que está dentro da pasta components
import { Placar } from './components/Placar';

function App() {

  // Variáveis comentadas que armazenam pontuações e nomes de times
  // const pontuacaoTime1 = 2;
  // const pontuacaoTime2 = 20;
  // const time1 = "Aquele que não deve ser anunciado"
  // const time2 = "Aquele que não deve ser visto";

  // FUNÇÃO PARA EXIBIR MENSAGENS DINAMICAMENTE
  // Com base na pontuação dos times, retorna diferentes mensagens
  // function exibirMensagem(){
  //   if(pontuacaoTime1 > 5 && pontuacaoTime2 > 10){
  //     return <b>Você é o campeão</b>
  //   }
  //   else if(pontuacaoTime1 > 15){
  //     return <i>Você está quase lá</i>
  //   }
  //   else if(pontuacaoTime1 > 10){
  //     return <i>Continue, não desista!</i>
  //   }
  //   else{
  //     return <p>Falta começar!</p>
  //   }
  // }

  // Array de objetos representando frutas, cada objeto possui nome, valor e peso
  const frutas = [
    {
      nome:"Maçã",
      valor:1.99,
      peso:50,
    },{
      nome:"Pera",
      valor:2.99,
      peso:2,
    },{
      nome:"Manga",
      valor:4.99,
      peso:5,
    },{
      nome:"Uva",
      valor:9.99,
      peso:90,
    },
    {
      nome:"Banana",
      valor:4.55,
      peso:20,
    }
  ];

  return (
    <>
        <header>Cabecalho</header>
      <div>
        {/* 
          Exibição de pontuação de times com cores condicionais
          Se a pontuação de um time for maior que a do outro, o nome aparece em verde, caso contrário vermelho
          Está comentado no momento
        */}
        {/* <span>A pontuação do time <span style={{
          color:pontuacaoTime1 > pontuacaoTime2 ? "green":"red",
          height:"200px"
        }}>{time1}</span> é {pontuacaoTime1}</span>
        <br/>
        <span>A pontuação do time <span style={{
          color:pontuacaoTime2 > pontuacaoTime1 ? "green" : "red"
        }}>{time2}</span> é {pontuacaoTime2}</span>
        <br/>
        {isAdmin && <b>Usuários</b>} */}

        {/* Exemplo de renderização condicional simples */}
        {/* {pontuacao > 20 ? <b>Você é o campeão</b>: <i>Você é o perdedor</i>} */}

        {/* Chamada da função exibirMensagem para renderizar mensagens com base na pontuação */}
        {/* {exibirMensagem()} */}

        {/* 
          Exibição de lista de frutas com map
          Cada fruta é exibida com nome, peso e valor
          Atualmente comentado
        */}
        {/* <ul>
          {frutas.map(fruta=>(
            <li>
              <span>Nome:{fruta.nome}</span>&nbsp;&nbsp;&nbsp;
              <span>Kg:{fruta.peso}</span>&nbsp;&nbsp;&nbsp;
              <span>R$:{fruta.valor}</span>&nbsp;&nbsp;&nbsp;
            </li>
          ))}
        </ul> */}

        {/* Renderização de múltiplos componentes Placar, cada um representando uma rodada */}
        <h2>Rodada 1</h2>
        <Placar pontuacao1={20} pontuacao2={30}/> {/* Placar com pontuação 20 e 30 */}

        <h2>Rodada 2</h2>
        <Placar pontuacao1={30} pontuacao2={40} disabled={true}/> {/* Placar desabilitado */}

        <h2>Rodada 3</h2>
        <Placar pontuacao1={20} pontuacao2={10}/> {/* Placar com pontuação 20 e 10 */}
      </div>
    </>
  )
}

export default App
