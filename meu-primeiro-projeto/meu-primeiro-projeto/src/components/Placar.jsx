// Exporta a função Placar como componente React
// Recebe como props: pontuacao1, pontuacao2 e disabled
export function Placar({ pontuacao1, pontuacao2, disabled }) {
 
  return (
    <div>
      {/* Exibe a pontuação do Time 1 */}
      <span>Pontuacao Time 1 {pontuacao1}</span><br/>

      {/* Exibe a pontuação do Time 2 */}
      <span>Pontuacao Time 2 {pontuacao2}</span>

      {/* 
        Renderiza um botão "Visualizar Estatisticas" somente se disabled for false
        O atributo disabled do botão é o inverso da prop 'disabled', ou seja:
        - Se 'disabled' for true, o botão não é exibido
        - Se 'disabled' for false, o botão é exibido habilitado
      */}
      {!disabled && <button disabled={!disabled}>Visualizar Estatisticas</button>}
    </div>
  )
}