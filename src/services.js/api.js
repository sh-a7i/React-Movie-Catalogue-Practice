const API_KEY = "c56be7f9db9d040731df3d69b868fe76";
const BASE_URL = "https://api.themoviedb.org/3"

export const getPopularMovies = async() => {
    try{
        
        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
        const data = await response.json();
        return data.results;
    }catch (e){
        console.log("error: could not fetch movies",e);
    }
};

export const searchMovies = async(query) => {
    try{
        const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
        const data = await response.json();
        return data.results;
    }catch (e){
        console.log("error: could not fetch movies",e);
        return [];
    }
};