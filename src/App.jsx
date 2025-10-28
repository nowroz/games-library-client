import GamesList from "./components/gamesList/GamesList";

const gamesPromise = fetch("http://localhost:3000/games").then((res) =>
  res.json(),
);

function App() {
  return (
    <>
      <main className="container mx-auto border bg-[#FFA07A]">
        <section className="mx-4 my-20">
          <h1 className="p-4 text-5xl font-bold bg-white">Games Library</h1>
        </section>
        <GamesList gamesPromise={gamesPromise}></GamesList>
      </main>
    </>
  );
}

export default App;
