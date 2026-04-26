import React from 'react';
import Card from './components/Card';

function App() {
  return (
    <div className="container py-5">
      <div className="row">
        
        {/*Карточка 1*/}
        <div className="col-md-6 mb-4 d-flex justify-content-center">
          <Card style={{ width: '18rem' }}>
            <Card.Image src="https://placehold.co/600x400/e9ecef/6c757d?text=Image+cap" />
            <Card.Body>
              <Card.Title>Card title</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up the bulk of the card's content.
              </Card.Text>
              <Card.Button href="#">Go somewhere</Card.Button>
            </Card.Body>
          </Card>
        </div>

        {/*Карточка 2*/}
        <div className="col-md-6 mb-4 d-flex justify-content-center">
          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Special title treatment</Card.Title>
              <Card.Text>
                With supporting text below as a natural lead-in to additional content.
              </Card.Text>
              <Card.Button href="#">Go somewhere</Card.Button>
            </Card.Body>
          </Card>
        </div>

      </div>
    </div>
  );
}

export default App;