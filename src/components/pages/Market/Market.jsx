import { useState } from "react";
import "./Market.css";
import { Eye } from "lucide-react";
import art from "../../../Category Card/virtual.png";
import collectibles from "../../../Category Card/collectibles.png";
import music from "../../../Category Card/music.png";
import photography from "../../../Category Card/photography.png";
import video from "../../../Category Card/video.png";
import utility from "../../../Category Card/utility.png";
import sport from "../../../Category Card/sport.png";
import virtual from "../../../Category Card/Category Icon.png";
import galaxy from "../../../assets/galaxy.png";
import edena from "../../../assets/edena.png";
import astro from "../../../assets/Fiction.png";

const categories = [
  { name: "Art", img: art },
  { name: "Collectibles", img: collectibles },
  { name: "Music", img: music },
  { name: "Photography", img: photography },
  { name: "Video", img: video },
  { name: "Utility", img: utility },
  { name: "Sport", img: sport },
  { name: "Virtual Worlds", img: virtual },
];

const nfts = [
  {
    id: 1,
    title: "Distant Galaxy",
    author: "MoonDancer",
    price: "1.63 ETH",
    bid: "0.33 wETH",
    img: galaxy,
  },
  {
    id: 2,
    title: "Life On Edena",
    author: "NebulaKid",
    price: "1.63 ETH",
    bid: "0.33 wETH",
    img: edena,
  },
  {
    id: 3,
    title: "AstroFiction",
    author: "Spacezone",
    price: "1.63 ETH",
    bid: "0.33 wETH",
    img: astro,
  },
];

export default function Market() {
  const [active, setActive] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const visibleNfts = showAll ? [...nfts, ...nfts] : nfts;

  return (
    <div className="nft-page">
      <div className="container">
        <section>
          <h2 className="title">Browse Categories</h2>

          <div className="cat-grid">
            {categories.map(({ name, img }) => (
              <button
                key={name}
                className={"cat" + (active === name ? " cat-active" : "")}
                style={{ background: `url("${img}") center / cover` }}
                onClick={() => setActive(active === name ? null : name)}
              >
                <span className="cat-label">{name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="discover">
          <div className="discover-head">
            <div>
              <h2 className="title">Discover More NFTs</h2>
              <p className="sub">Explore New Trending NFTs</p>
            </div>

            <button className="see-all" onClick={() => setShowAll(!showAll)}>
              <Eye size={13} />
              {showAll ? "Show less" : "See All"}
            </button>
          </div>

          <div className="nft-grid">
            {visibleNfts.map((n, i) => (
              <article className="nft" key={n.id + "-" + i}>
                <img className="nft-img" src={n.img} alt={n.title} />

                <div className="nft-info">
                  <h3>{n.title}</h3>
                  <div className="author">
                    <span className="avatar" />
                    {n.author}
                  </div>

                  <div className="nft-row">
                    <div>
                      <small>Price</small>
                      <p>{n.price}</p>
                    </div>
                    <div className="right">
                      <small>Highest Bid</small>
                      <p>{n.bid}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
