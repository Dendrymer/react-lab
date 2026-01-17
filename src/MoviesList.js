export default function MovieList(props) {
  return (
<div>
    <h2>Titles</h2>
    <ul>
      {props.movies.map((movie, index) => (
        <li key={index}>
          {movie.title} ({movie.year})
        </li>
      ))}
    </ul>
</div>
  );
}
