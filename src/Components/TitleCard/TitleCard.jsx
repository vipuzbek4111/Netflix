import { useRef, useEffect, useState } from "react";
import cards_data from "../../assets/cards/Cards_data";

function TitleCard({ title, movies, topMovies, upcomingMovies, blocbusterMovies }) {

  
  const cardRef = useRef(null);

  useEffect(() => {
    const cardElement = cardRef.current;

    const handleWheel = (evt) => {
      evt.preventDefault();
      cardElement.scrollLeft += evt.deltaY;
    };

    if (cardElement) {
      cardElement.addEventListener("wheel", handleWheel);
    }

    return () => {
      if (cardElement) {
        cardElement.removeEventListener("wheel", handleWheel);
      }
    };
  }, []);

  return (
    <>
      <div className="mt-[50px] mb-[30px]">
        <h2 className="mb-2 text-[20px] font-semibold text-white">{title}</h2>
        <div
          ref={cardRef}
          className="flex flex-nowrap overflow-x-auto gap-4 p-4 scroll-smooth 
             [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {movies?.map((movie, i) => (
            <div key={i} className="flex-shrink-0 w-48">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt=""
                className="w-full h-auto rounded-lg"
              />
              <p className=" mt-2 font-medium text-white">{movie.title}</p>
            </div>
          ))}
          {topMovies?.map((topMovie, i) => (
            <div key={i} className="flex-shrink-0 w-48">
              <img
                src={`https://image.tmdb.org/t/p/w500${topMovie.poster_path}`}
                alt=""
                className="w-full h-auto rounded-lg"
              />
              <p className=" mt-2 font-medium text-white">{topMovie.title}</p>
            </div>
          ))}
          {upcomingMovies?.map((upcomingMovies, i) => (
            <div key={i} className="flex-shrink-0 w-48">
              <img
                src={`https://image.tmdb.org/t/p/w500${upcomingMovies.poster_path}`}
                alt=""
                className="w-full h-auto rounded-lg"
              />
              <p className=" mt-2 font-medium text-white">{upcomingMovies.title}</p>
            </div>
          ))}
          {upcomingMovies?.map((upcomingMovies, i) => (
            <div key={i} className="flex-shrink-0 w-48">
              <img
                src={`https://image.tmdb.org/t/p/w500${upcomingMovies.poster_path}`}
                alt=""
                className="w-full h-auto rounded-lg"
              />
              <p className=" mt-2 font-medium text-white">{upcomingMovies.title}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default TitleCard;
