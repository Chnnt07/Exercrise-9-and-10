import Card from "react-bootstrap/Card";

import anh1 from "../assets/anh1.jpg";

function SimpleCard() {

  return (
    <Card className="mb-4 p-3">

      <h2 className="mb-4">
        Exercise 9.4
      </h2>

      <div className="exercise4-container">

        <div className="image-box">

          <img
            src={anh1}
            alt="Personal"
            className="personal-image"
          />

        </div>

        <div className="content-box">

          <h2 className="title">
            Chiến Nguyễn
          </h2>

          <p className="description">
            Photographer in FUP
          </p>

        </div>

      </div>

    </Card>
  );
}

export default SimpleCard;