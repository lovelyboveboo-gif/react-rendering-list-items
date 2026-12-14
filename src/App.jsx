import "./App.css";
// 1) Import ข้อมูลภาพยนตร์ (Array ของ Object) จาก data/movies.jsx
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1 className="movie-list-title">Movie List Section</h1>

        {/* 2) วนลูป movies ด้วย map: ภาพยนตร์ 1 เรื่อง = การ์ด 1 ใบ
            ใช้ title เป็น key เพราะชื่อเรื่องไม่ซ้ำกัน */}
        {movies.map((movie) => (
          <div className="movie-card" key={movie.title}>
            {/* 3) แสดงภาพหน้าปก */}
            <img className="movie-image" src={movie.image} alt={movie.title} />

            {/* 4) แสดงรายละเอียดของภาพยนตร์ */}
            <div className="movie-detail">
              <p>Title: {movie.title}</p>
              <p>Year: {movie.year}</p>
              <p>Runtime: {movie.runtime}</p>
              <p>Director: {movie.director}</p>

              {/* 5) genres เป็น Array จึงใช้ map ซ้อนอีกชั้น
                  ใช้ชื่อหมวดหมู่เป็น key เพราะไม่ซ้ำกันในเรื่องเดียวกัน */}
              <div className="movie-genres">
                <span>Genres:</span>
                {movie.genres.map((genre) => (
                  <span className="movie-genre" key={genre}>
                    {genre}
                  </span>
                ))}
              </div>

              <p>IMDB Ratings: {movie.imdbRating}</p>
              <p>IMDB Votes: {movie.imdbVotes}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
