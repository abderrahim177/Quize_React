
import '../Style/Form.css';
export default function Form({closeForm}){

  return(
    <div className="container">
     
        <div className="overlay">

          <div className="formBox">
                <p className='Back' onClick={closeForm}>X</p>
            
            <input type="text" placeholder="Username"/>
            <input type="email" placeholder="email"/>
            <input type="password" placeholder="Password"/>
            <button className="submitBtn" >Login</button>

          </div>

        </div>
      
    </div>
  )
}