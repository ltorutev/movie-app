
import {Button, Carousel} from "antd"
import "./SliderMovies.scss";
import {Link} from "react-router-dom";
import Loading from "../Loading";

export default function SliderMovies(props) {
    const { movies: { loading, result, error} } = props;
    if(loading || !result){
        return <Loading/>;
    }

    return(
        <Carousel autoplay className="slider-movies">
            {result.results.map(movie => (
                <Movie key={movie.id} movie={movie}/>
            ))}
        </Carousel>
    )
}

function Movie({ movie: { id, backdrop_path, title, overview}}) {
    const backdropPath = `https://image.tmdb.org/t/p/original/${backdrop_path}`
    return(
        <div className="slider-movies__movie"
        style={{backgroundImage: `url('${backdropPath}')`}}>
            <div className="slider-movies__movie-info">
                <div>
                    <h2>{title}</h2>
                    <p>{overview}</p>
                    <Link to={`/movie/${id}`}>
                        <Button type="primary"> Ver más</Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
