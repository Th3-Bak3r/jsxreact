import 'bootstrap/dist/css/bootstrap.min.css';
import { Card } from "react-bootstrap";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "there!";

function App() {
  return (
    <>
      <Card style={{ width: "22rem", margin: "20px auto" }}>
        <Card.Body>
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div style={{ textAlign: "center" }}>
        {firstName ? (
          <>
            <h3>Hello, {firstName}</h3>
            <img
              src="https://cdn.pixabay.com/photo/2023/11/17/13/36/momentum4wireless-8394337_1280.jpg"
              alt="hello"
              style={{ marginTop: "10px" }}
            />
          </>
        ) : (
          <h3>Hello, there!</h3>
        )}
      </div>
    </>
  );
}

export default App;
