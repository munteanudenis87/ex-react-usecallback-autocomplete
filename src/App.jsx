import { useCallback, useEffect, useState } from "react"

const debounce = (callback, delay) => {
  let timeout;
  return (value) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      callback(value);
    }, delay);
  };
};

function App() {

  const [query, setQuery] = useState('');
  const [suggerimenti, setSuggerimenti] = useState([]);

  const fetchProd = async (query) => {
    if(!query.trim()){
      setSuggerimenti([]);
      return;
    }
    try{
      const res = await fetch(`http://localhost:3333/products?search=${query}`)
      const data = await res.json();
      setSuggerimenti(data);
      console.log('chiamata');
    }catch(error){console.error(error)};
  }

  const debouncedFetchProd = useCallback(
    debounce(fetchProd, 300)
  , []);

  useEffect(() => {
    debouncedFetchProd(query);
  }, [query]);

  return (
    <>
      <h1>React usecallback autocomplete</h1>
      <input 
        type="text"
        placeholder="Cerca"
        value={query}
        onChange={event => setQuery(event.target.value)} 
      />
      {suggerimenti.length > 0 && (
        <div>
          {suggerimenti.map((prodotto) => (
            <p key={prodotto.id}>{prodotto.name}</p>
          ))}
        </div>
      )}
    </>
  )
}

export default App

//  Premessa: Stai sviluppando un campo di ricerca intelligente simile a quello di Amazon. 
// Quando l'utente digita, una tendina di suggerimenti mostra i prodotti corrispondenti alla ricerca. 
// Per evitare richieste API eccessive, devi ottimizzare la ricerca con il debounce.

//   Milestone 1: Creare un campo di ricerca e mostrare la lista dei suggerimenti
//  Crea un campo di input (<input type="text">) in cui l’utente può digitare.

//  Effettua una chiamata API a: 
//  /products?search=[query]

//  La query deve essere sostituita con il testo digitato.
//  Mostra i risultati API sotto l'input in una tendina di suggerimenti.

//  Se l'utente cancella il testo, la tendina scompare.

//  Obiettivo: Mostrare suggerimenti dinamici in base alla ricerca dell'utente.

//  Milestone 2: Implementare il Debounce per Ottimizzare la Ricerca
//  Attualmente, ogni pressione di tasto esegue una richiesta API. Questo è inefficiente!
//  Implementa una funzione di debounce per ritardare la chiamata API fino a quando l’utente smette di digitare per un breve periodo (es. 300ms)
//  Dopo l’implementazione, verifica che la ricerca non venga eseguita immediatamente a ogni tasto premuto, ma solo dopo una breve pausa.

//  Obiettivo: Ridurre il numero di richieste API e migliorare le prestazioni.