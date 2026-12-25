import './App.css'
function Greeting(){
  return <p>Welcome to my portfolio</p>;
}
function App() {
  return (
    <main>
      <h1>Nathanael Wilson Bong</h1>
      <Greeting />
      {/* capital letter = my React component while small letter = HTML <tag></tag>*/}
    </main>
  )
}

export default App
