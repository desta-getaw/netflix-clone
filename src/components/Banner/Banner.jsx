// import NetflixBannerLogo from "../../assets/images/logo.png";
import NetflixBannerLogo from "../../assets/image/logo.png";
import React, { useEffect, useState } from "react";
import { Play, Info } from "lucide-react";
import styles from "./Banner.module.css";
import movieInstance from "../../Utility/MovieInstance"; // Removed the curly braces
import requests from "../../Utility/requestUrls";
const BANNER_BASE = "https://image.tmdb.org/t/p/original/";

function Banner() {
  const [bannerImage, setBannerImage] = useState(null);

  useEffect(() => {
    async function fetchBannerImage() {
      const request = await movieInstance.get(requests.fetchNetflixOriginals);
      setBannerImage(
        request.data.results[
          Math.floor(Math.random() * request.data.results.length)
        ],
      );
    }
    fetchBannerImage();
  }, []);
    function truncate(str, n) {
      return str?.length > n ? str.slice(0, n - 1) + "..." : str;
    }

  return (
    <div
      className={styles.banner}
      style={{
        backgroundSize: "cover",
        backgroundImage:
          bannerImage && bannerImage.backdrop_path
            ? `url("${BANNER_BASE}${bannerImage.backdrop_path}")`
            : undefined,
      }}
    >
      <div className={styles.contents}>
        {/* netflix image */}
        <img
          className={styles.logoImage}
          src={NetflixBannerLogo}
          alt="Netflix Banner"
        />
        {/* title */}
        {/* <h1 className={styles.title}>{bannerImage?.originalname}</h1> */}
        <h1 className={styles.title}>{bannerImage?.original_name}</h1>

        {/* description */}
        <h1 className={styles.description}>
          {truncate(bannerImage?.overview, 120)}
        </h1>

        {/* buttons */}
        <div className={styles.buttonContainer}>
          <button className={styles.button}>
            <Play size={30} />
            Play
          </button>
          <button className={styles.button}>
            <Info size={30} />
            My List
          </button>
        </div>
      </div>
      {/* fade``*/}
      <div></div>
    </div>
  );
}

export default Banner;
