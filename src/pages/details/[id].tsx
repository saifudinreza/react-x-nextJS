import { useRouter } from "next/router";
import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";

const movidetail = () => {
  const router = useRouter();
  const [movieDetail, setMovieDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getDetailData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://api.imdbapi.dev/titles/${router.query.id}`,
      );
      setMovieDetail(res.data);
      setError(null);
      console.log(res.data);
    } catch (err: any) {
      setError(err.message || "Gagal memuat data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (router.query.id) {
      getDetailData();
    }
  }, [router.query.id]);

  // Loading state
  if (loading) {
    return (
      <div className="flex h-screen justify-center items-center">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  // Error state
  if (error || !movieDetail) {
    return (
      <div className="flex h-screen justify-center items-center">
        <div className="text-center">
          <p className="text-red-500 text-xl mb-4">
            Error: {error || "Film tidak ditemukan"}
          </p>
          <button
            onClick={() => router.back()}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className=" flex h-screen justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-y-4 max-w-[1000px]">
        <div className="flex flex-row gap-x-4 ">
          <div>
            <Image
              src={movieDetail?.primaryImage?.url}
              alt={movieDetail?.primaryTitle}
              width={300}
              height={300}
              className="rounded-lg"
            />
          </div>
          <div>
            <h1 className="text-3xl text-white mt-8 ">
              {movieDetail?.primaryTitle}
            </h1>
            <h2>{movieDetail?.plot}</h2>
            <div className="flex flex-row mt-2 mb-2">
              {movieDetail?.genres?.map((genre: any) => (
                <p
                  key={genre}
                  className="border border-green-300 rounded-full text-sm px-2 py-1 mr-2 text-green-300"
                >
                  {genre}
                </p>
              ))}
            </div>
            <div className="flex flex-row gap-x-4">
              {movieDetail?.stars?.map((star: any) => (
                <div className="">
                  <div className=" max-h-[80px] max-w-[80px] overflow-hidden rounded-full">
                    <Image
                      src={star.primaryImage.url}
                      alt={star.displayName}
                      width={80}
                      height={80}
                      className="rounded-lg object-cover w-[80px] h-[80px]"
                    />
                  </div>
                  <div className="max-w-[80px] text-center">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {star.displayName}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default movidetail;
