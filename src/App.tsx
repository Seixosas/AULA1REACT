import "./styles.css";
import { useState } from "react";

function Home({ mudarTela }) {
  return (
    <div className="App">
      <h1>Tela Inicial</h1>
      <p>Bem-vindo ao aplicativo React.</p>
      <button onClick={() => mudarTela("sobre")}>Ir para Sobre</button>
    </div>
  );
}

function Sobre({ mudarTela }) {
  return (
    <div className="App">
      <h1>Tela Sobre</h1>
      <p>Este aplicativo troca de tela sem usar CMD.</p>
      <button onClick={() => mudarTela("home")}>Voltar</button>
    </div>
  );
}

export default function App() {
  const [tela, setTela] = useState("home");

  return (
    <>
      {tela === "home" && <Home mudarTela={setTela} />}
      {tela === "sobre" && <Sobre mudarTela={setTela} />}
    </>
  );
}
