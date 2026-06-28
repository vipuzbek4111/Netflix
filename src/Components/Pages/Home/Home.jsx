import { useState, useEffect } from "react";
import Navbar from "../../Navbar/Navbar";
import hero_banner from "../../../assets/hero_banner.jpg";
import hero_title from "../../../assets/hero_title.png";
import play_icon from "../../../assets/play_icon.png";
import info_icon from "../../../assets/info_icon.png";
import TitleCard from "../../TitleCard/TitleCard";
import Footer from "../../Footer/Footer";
import API_KEY from "../../../data";

function Home() {
  const [movies, setMovies] = useState([]);
  const [topMovies, setTopMovies] = useState([]);
  const [upcomingMovies, setupComingMovies] = useState([]);
  const [bannerMovie, setBannerMovies] = useState([]);

  const movieData = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`,
    );

    const data = await res.json();
    setMovies(data.results);
  };

  const movieDataBanner = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`,
    );

    const data = await res.json();
    setBannerMovies(data.results[0]);
    console.log(data.results[0]);
    
  };

  const topMovieData = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`,
    );

    const data = await res.json();
    setTopMovies(data.results);
    console.log(data);
  };

  const upcomingMovieData = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`,
    );

    const data = await res.json();
    setupComingMovies(data.results);
    console.log(data);
  };

  const blocbusterMovieData = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/blocbuster?api_key=${API_KEY}`,
    );

    const data = await res.json();
    setBlocbusterMovies(data.results);
    console.log(data);
  };

  useEffect(() => {
    movieData();
    topMovieData();
    upcomingMovieData();
    movieDataBanner();
  }, []);

  return (
    <>
      <Navbar />

      <div className="relative">
        <img
          src={`https://image.tmdb.org/t/p/w500${bannerMovie.backdrop_path}`}
          alt="Hero Banner"
          className="w-full [mask-image:linear-gradient(to_right,transparent,black_75%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_75%)]"
        />
        <div className="absolute w-full pl-[6%] bottom-0">
         <h2 className="text-[50px] text-white font-bold">{bannerMovie.title}</h2>
          <p className="max-w-[700px] text-[17px] mb-5 text-[#e5e5e5]">
           { bannerMovie.overview } 
          </p>
          <div className="flex gap-[10px] mb-[50px]">
            <button className="border-0 outline-none py-2 px-5 inline-flex items-center gap-[10px] text-[15px] font-semibold bg-white rounded-[4px] cursor-pointer">
              <img src={play_icon} alt="Play" className="w-[25px]" />
              Play
            </button>
            <button className="border-0 outline-none py-2 px-5 inline-flex items-center gap-[10px] text-[15px] font-semibold bg-white rounded-[4px] cursor-pointer">
              <img src={info_icon} alt="Info" className="w-[25px]" />
              More Info
            </button>
          </div>

          <TitleCard title={`Popular on Netflix`} movies={movies} />
        </div>
      </div>

      <div className="pl-[6%]">
        <TitleCard
          title={`Blocbuster Movies`}
         
        />
        <TitleCard title={`Only on Netflix`} />
        <TitleCard title={`Upcoming`} upcomingMovies={upcomingMovies} />
        <TitleCard title={`Top Pics for you`} topMovies={topMovies} />
      </div>
      <Footer />
    </>
  );
}

export default Home;
