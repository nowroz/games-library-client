const AddGameForm = ({ games, setGames }) => {
  const handleAddGame = (event) => {
    event.preventDefault();

    const form = event.target;

    const name = form.name.value.trim();
    const company = form.companyName.value.trim();

    const newGame = { name, company };

    fetch("http://localhost:3000/games", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newGame),
    })
      .then((res) => res.json())
      .then((addedGame) => {
        console.log(addedGame);
        setGames([...games, addedGame]);
      })
      .catch((error) => console.error(error.message));
  };

  return (
    <div>
      <form onSubmit={handleAddGame}>
        <fieldset className="border p-4 rounded-2xl bg-white">
          <legend className="p-4 bg-white rounded-2xl text-sm font-bold">
            Add New Game
          </legend>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm" htmlFor="name">
                Name
              </label>
              <input
                className="px-3 py-2 border border-gray-200 rounded-xl focus:outline-orange-200"
                type="text"
                name="name"
                id="name"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm" htmlFor="companyName">
                Company Name
              </label>
              <input
                className="px-3 py-2 border border-gray-200 rounded-xl focus:outline-orange-200"
                type="text"
                name="companyName"
                id="companyName"
              />
            </div>
            <button className="px-3 py-2 border border-gray-200 rounded-xl bg-orange-200 cursor-pointer active:scale-[99%]">
              Add Game
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  );
};

export default AddGameForm;
