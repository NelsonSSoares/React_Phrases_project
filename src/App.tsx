import "./App.css";
import logo from "../src/assets/logo.png";

function App() {
  return (
    <>
      <div className="container">
        <img className="logo" src={logo} alt="logo frases" />

        <h2 className="title">Categorias</h2>
        <section className="category-area">
          <button className="category-button">Motivação</button>
          <button className="category-button">Bom dia</button>
        </section>
        <button className="button-phrase">Gerar fraaaase</button>
        <p className="phrase-area">ALGUMA FRASE CARAI</p>
      </div>
    </>
  );
}

export default App;
