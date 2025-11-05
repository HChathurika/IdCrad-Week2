

function IdCard(props) {
  

  return(
    <div className="card">
    
      <img src = {props.picture} alt="IdCard"></img>
      <ul>
        <li> FirstName: {props.firstName}</li>
        <li> LastName: {props.lastName}</li>
        <li> Gender: {props.gender}</li>
        <li> Heigh: {props.hight}</li>
        <li> BirthDay: {props.birth.toDateString()}</li>
      </ul>
       
        
      
    </div>
       
  );
}

export default IdCard;
