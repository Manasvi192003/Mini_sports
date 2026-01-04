import match1 from "../images/match1.jpg";
import match2 from "../images/Match2.png";
import match3 from "../images/match3.jpg";

export default function Carousel3D() {
  return (
    <div className="carousel-wrapper">
      <div className="carousel">
        <div className="carousel-content">
          <div
            className="carousel-item cricket"
            style={{ "--img": `url(${match1})` }}
          ></div>

          <div
            className="carousel-item football"
            style={{ "--img": `url(${match2})` }}
          ></div>

          <div
            className="carousel-item tennis"
            style={{ "--img": `url(${match3})` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

