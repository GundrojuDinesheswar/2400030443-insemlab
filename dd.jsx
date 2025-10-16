import React from 'react';

function Card(props) {
  return (
    <div style={{ 
      border: '1px solid #ccc', 
      padding: '16px', 
      borderRadius: '8px', 
      marginBottom: '16px' 
    }}>
      {props.children}
    </div>
  );
}

export default function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Card Component Example</h1>

      <Card>
        <h2>Title inside Card</h2>
        <p>This is some content inside the card component.</p>
      </Card>

      <Card>
        <img 
          src="https://placekitten.com/200/150" 
          alt="Kitten" 
          style={{ borderRadius: '8px', width: '100%' }} 
        />
        <p>Cute kitten wrapped inside the card component.</p>
      </Card>

      <Card>
        <button 
          style={{ 
            padding: '8px 16px', 
            borderRadius: '4px', 
            border: '1px solid #888', 
            background: '#f5f5f5' 
          }}
        >
          Click Me
        </button>
      </Card>
    </div>
  );
}
