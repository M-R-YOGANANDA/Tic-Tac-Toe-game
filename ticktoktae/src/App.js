import Game from './Game';
import Home from './Home';
import { useNavigate } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';


function App() {
  return (<>
  <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<Game />} />
      </Routes>
    </Router>
    
  </>)
}

export default App;





export function GoButton() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/Game'); 
  };

  return (
  <>
  <button onClick={handleClick} className='start'>Start Game</button>

  </>);
}






// combinations [(1,2,3)(4,5,6)(7,8,9)(1,4,7)(2,5,8)(3,6,9)(1,5,9)(3,5,7) ]














//  let a=1;
//   function remove(e){
    
//     if (num.length>0){
//      var index = num.indexOf(e.target.id);
//      if (index!==1){
//      num.splice(index, 1);
//      if ((a%2) === 1){
//       a++
//       return "x"
//      }
//      else{
//       a++
//      return "o"
//      }       
      
//      }
//     }
//     else{
//       alert("restart the game") 
//          }
//   }
 