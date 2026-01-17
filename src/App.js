import './App.css';
import {useState} from "react";
import "milligram";

function App() {
    const [title, setTitle] = useState("");
    const [rok, setRok] = useState("");
    const [movies, setMovies] = useState([ ]);


    let message;
    if (title.length < 5) {
        message = <div>Tutuł jest za krótki. Nagrywają takie filmy?</div>;
    } else if (title.length < 15) {
        message = <div>Tytuł jest ekstra, w sam raz na plakat przed kinem!</div>;
    } else {
        message = <div>Tytuł jest za długi, nikt tego nie zapamięta.</div>;
    }

    function handleTitleChange(event) {
        setTitle(event.target.value);
    }
    function handleRokChange(event) {
        setRok(event.target.value);
    }

    function addMovie() {
    if (title.trim() === "" || rok.trim() === "") {
        alert("Uzupełnij tytuł i rok");
    return;
  }

  if (title.length < 5) {
    alert("Tytuł jest za krótki!");
    return;
  }

  if (title.length > 15) {
    alert("Tytuł jest za długi!");
    return;
  }

    const newMovie = { title, rok };

    // dopisujemy nowy film do tablicy
    setMovies([...movies, newMovie]);

    // czyścimy formularz
    setTitle("");
    setRok("");
  }


    return (
        <div className="container">
            <h1>My favourite movies to watch</h1>
            <h2>Titles</h2>
        <ul>
        {movies.map((movie, index) => (
            <li key={index}>
            {movie.title} ({movie.rok})
            </li>
        ))}
        </ul>

            <h2>Add Movie</h2>


            <h6><b>Tytuł</b></h6>
            <input type="text" value={title} onChange={handleTitleChange}/>
            {title.length > 0 && <div>{message}</div>}

            <h6><b>Rok nagrania</b></h6>
            <input type="number" value={rok} onChange={handleRokChange}/>
            <button onClick={addMovie}>Dodaj Film</button>

        </div>
    );
}

export default App;
