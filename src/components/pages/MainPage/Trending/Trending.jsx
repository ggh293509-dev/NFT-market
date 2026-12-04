import "./Trending.css"
import TrendingBottom from "./TrendingBottom"
import TrendingTop from "./TrendingTop"
const Trending = () => {
  return (
    <section id="trending">
        <div className="container">
            <div className="trending">
                <TrendingTop/>
                <TrendingBottom/>
            </div>
        </div>
    </section>
  )
}

export default Trending