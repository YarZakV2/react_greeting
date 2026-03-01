import React from 'react';
import Greeting from './Greeting';
import Message from './Message';
import Button from './Button';

function App() {
  // Обробник для кнопки
  const handleClick = () => {
    console.log('Кнопка натиснута!');
  };

  return (
    <div>
      <Greeting name="Іван" />
      <Message text="Це ваше довільне повідомлення." />
      <Button onClick={handleClick} />
    </div>
  );
}

export default App;