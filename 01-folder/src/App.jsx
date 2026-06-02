/*
Note: We can't write HTML directly in JavaScript, but JSX lets us write HTML-like syntax that gets converted into JavaScript.
*/

// function App(){
//   return <h1>Hello guys</h1>
// }
// export default App



/*
React a amra 2ta element return korte parbo na. tai 1ta div er moddhe sob kichu korbo jemon ta html er moddhe kori.
Note: A Fragment in React lets you group multiple elements without adding an extra HTML element to the DOM. orthak amra jehetu multiple element return korte parbo na ejonno amra multiple element fragment use kore return korbo.
*/
function App() {
  return (
    <>
      <div id="baba">Father</div>
      <div id="kaka">Auncle</div>
      <div className="vatija">Vatija</div>
    </>
  )
}

export default App