import React from 'react';

function Title(props) {
  return <h2 style={{ margin: '0 0 10px 0', color: '#ff6600' }}>{props.text}</h2>;
}

function Description(props) {
  return <p style={{ margin: 0, color: '#aaa' }}>{props.text}</p>;
}

function Image(props) {
  return (
    <div style={{ width: '120px', backgroundColor: '#fff2cc', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: '2px solid #3f51b5' }}>
      {props.url ? (
        <img src={props.url} alt="card-img" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      ) : (
        <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffcc00' }}>IMG</span>
      )}
    </div>
  );
}

function SimpleCard(props) {
  const { title, description, imageUrl } = props.item;

  return (
    <div style={{ display: 'flex', width: '450px', border: '2px solid #3f51b5', backgroundColor: '#1a1a1a', fontFamily: 'sans-serif', overflow: 'hidden', margin: '20px' }}>
      <Image url={imageUrl} />
      <div style={{ padding: '15px', flex: 1 }}>
        <Title text={title} />
        <hr style={{ border: '0.5px solid #333', margin: '10px 0' }} />
        <Description text={description} />
      </div>
    </div>
  );
}

function B5() {
  const duLieuCard = {
    title: 'A Title',
    description: 'The description goes here.',
    imageUrl: ''
  };

  return (
    <div>
      <SimpleCard item={duLieuCard} />
    </div>
  );
}

export default B5;