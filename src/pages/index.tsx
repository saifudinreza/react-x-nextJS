import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const Home = () => {
  const [movieList, setMovielist] = useState([]);
  const router = useRouter();
  const getData = async () => {
    const res = await axios.get("https://api.imdbapi.dev/titles");
    console.log(res.data.titles);
    setMovielist(res.data.titles);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className={`w-full  bg-zinc-50 font-sans dark:bg-black`}>
      <div className="flex justify-center mx-auto mt-8 ">
        <div>
          <div className="flex flex-row">
            <h1 className="text-3xl text-white mb-4">Your recent movies</h1>
          </div>
          <div className="flex flex-row gap-x-4">
            {movieList.slice(0, 6).map((movie: any) => (
              <div
                onClick={() => router.push(`/details/${movie.id}`)}
                key={movie.id}
                className="flex w-[100px] shrink-0 cursor-pointer flex-col items-center gap-y-2 transition-transform hover:scale-110"
              >
                <div className="relative h-[200px] w-full overflow-hidden rounded-lg">
                  <Image
                    src={movie.primaryImage.url}
                    alt={movie.primaryTitle}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
                <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
                  {movie.primaryTitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
