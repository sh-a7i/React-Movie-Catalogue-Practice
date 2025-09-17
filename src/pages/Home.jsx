import MovieCard from "../components/MovieCard"
import {useState, useEffect} from "react"
import "../css/Home.css"
import { searchMovies,getPopularMovies } from "../services.js/api";

function Home(){
    const [searchQuery, setSearchQuery] = useState(""); //destructuring an array setsq is an function 
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        
        const loadPopularMovies = async () => { 
            try{
                const popularMovies = await getPopularMovies();
                console.log(popularMovies);
                setMovies(popularMovies);
            } catch(err){
                console.log(err)
                setError("Failed to load")
            }
            finally {
                setLoading(false)
            }
        }

        loadPopularMovies();
    }, []) //dependency array

    const handleSearch =  async (e)=> {
        e.preventDefault();
        if (!searchQuery.trim()) return // returns value undefined 
        if (loading) return


        setLoading(true)
        try{
            const searchResults = await searchMovies(searchQuery);

            setMovies(searchResults);
            setError(null);
        } catch(err){
            console.log(err)
            setError("Failed to search")
        }
        finally {
            setLoading(false)
        }

        setSearchQuery("");
    };

    
    return(
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                    type="text" 
                    placeholder="Search for movies..." 
                    className="search-input"
                    value={searchQuery}
                    onChange = {(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit"className="search-btn">Search</button>
            </form>

            {error && <div className="error-message">{error}</div>}
            {loading? (
                <div className="loading">Loading...</div>
            ):(
                <div className="movies-grid">
                    {movies.map( 
                        (movie) => 
                        (
                            <MovieCard movie={movie} key={movie.id}/>
                        )
                    )}
                </div>
            )}
            
        </div>
    )
}

export default Home