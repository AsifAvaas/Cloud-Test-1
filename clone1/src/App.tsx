import "./App.css";

function App() {
  const appKey = import.meta.env.VITE_APP_KEY || "env not loaded";

  return (
    <div>
      <div>Hello world</div>
      <div>{appKey}</div>
    </div>
  );
}

export default App;
