import { use, useState } from "react";
import AddGameForm from "../addGameForm/AddGameForm";

const GamesList = ({ gamesPromise }) => {
  const initialGames = use(gamesPromise);
  const [games, setGames] = useState([...initialGames]);

  return (
    <section className="mx-4 my-20">
      <h2 className="p-4 text-3xl font-semibold bg-white">Games:</h2>
      <ol className="list-decimal p-10 flex flex-col gap-4">
        {games.map((game) => (
          <li key={game.id}>
            <h3>{game.name}</h3>
            <h4 className="text-sm text-gray-700">{game.company}</h4>
          </li>
        ))}
      </ol>
      <AddGameForm games={games} setGames={setGames}></AddGameForm>
    </section>
  );
};

export default GamesList;
