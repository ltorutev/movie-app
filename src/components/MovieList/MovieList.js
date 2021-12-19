
import {List, Avatar, Button} from "antd";
import {Link} from 'react-router-dom'
import Loading from "../Loading";
import './MovieList.scss'
import useFetch from "../../hooks/useFetch";
import {API_KEY, URL_API} from "../../constants";
import {RightOutlined} from "@ant-design/icons";

export default function MovieList({title, movies: { loading, result, error}}){
    if(loading || !result){
        return <Loading/>;
    }
    return(
        <List
        className="movie-list"
        size="default"
        header={<h2>{title}</h2>}
        dataSource={result.results}
        renderItem={movie => <RenderMovie movie={movie}/>}
        />
    )
}

function RenderMovie({movie: {id, title, poster_path}}) {
    const posterPath = `https://image.tmdb.org/t/p/original/${poster_path}`
    return (
        <List.Item className="movie-list__movie">
            <List.Item.Meta
            avatar = {<Avatar src={posterPath}/>}
            title = {<Link to={`/movie/${id}`}>{title}</Link>}
            />
            <Link to={`/movie/${id}`}>
                <Button type="primary" shpe="circle" icon={<RightOutlined />}/>
            </Link>
        </List.Item>
    )
}