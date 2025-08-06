import { useState } from 'react'
import { type FormEvent } from 'react'
import './App.css'
import logoImg from './assets/logo.png'

interface InfoProps{
  title: string;
  gasolina: string | number;
  alcool: string | number;
}

function App() {
  const [gasolinaInput, setGasolinaInput] = useState<number | undefined>()
  const [alcoolInput, setAlcoolInput] = useState<number | undefined>()
  const [info, setInfo] = useState<InfoProps>()

  function calcular(event: FormEvent){
    event.preventDefault();

    if(alcoolInput != undefined && gasolinaInput != undefined){
      const calculo = (alcoolInput / gasolinaInput)
      console.log(calculo)

      if(calculo <= 0.7){
        setInfo({
          title: "Compensa usar álcool.",
          gasolina: formatarMoeda(gasolinaInput),
          alcool: formatarMoeda(alcoolInput)
        })
      }
      else{
        setInfo({
          title: "Compensa usar gasolina.",
          gasolina: formatarMoeda(gasolinaInput),
          alcool: formatarMoeda(alcoolInput)
        })
      }
    }
  }

  function formatarMoeda(valor: number){
    const valorFormatado = valor.toLocaleString("pt-br",
      {
        style: "currency",
        currency: "BRL"
      }
    )
    return valorFormatado;
  }

  return (
    <>
      <main className="container">
        <img src={logoImg} alt="Logo da calculadora gasolina x alcool"/>
        <h1 className="title">Qual a melhor opção?</h1>

        <form className="form" onSubmit={calcular}>
          <label>Álcool (Preço por litro):</label>
          <input className="input" type="number" placeholder="Exemplo: 4.90" required value={alcoolInput} onChange={(e) => setAlcoolInput(Number(e.target.value))} />

          <label>Gasolina (Preço por litro):</label>
          <input className="input" type="number" placeholder="Exemplo: 4.90" required value={gasolinaInput} onChange={(e) => setGasolinaInput(Number(e.target.value))} />

          <input className="button" type="submit" value="Calcular"/>
        </form>

        {info && Object.keys(info).length > 0 && (
          <section className="result">
            <h2 className="result-title">
              {info.title}
            </h2>

            <span>Álcool {info.alcool}</span>
            <span>Gasolina {info.gasolina}</span>
          </section>
        )}
      </main>
    </>
  )
}

export default App
