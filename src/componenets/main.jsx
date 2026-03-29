import "../Style/Main.css";
import React from 'react'
import logo_1 from '../assets/logo_1.png';
import logo_2 from '../assets/logo_2.png';
import logo_3 from '../assets/logo_3.png';
import logo_4 from '../assets/logo_4.png';
function Main() {
  return (
    <>
    <main className="Main">
      <section className="Content">
      <h1>Project of React</h1>
      <p>Lorem ipsum dolor sit amet consectetur,
         adipisicing elit. Quas, odit voluptatem 
         architecto magnam nulla aspernatur 
         incidunt accusamus debitis esse dolorum?
         </p>
         <article>
      <button className="btn Show">Show More</button>   
      <button className="btn Connect">Sing In</button>
      </article>
      </section>
     
      </main>
       <section className="Section_Images">
        <article>
          <img className="logo logo_1" src={logo_1} alt="" />
        </article>
        <article>
          <img className=" logo_1" src={logo_2} alt="" />
        </article>
        <article>
          <img className="logo_1" src={logo_3} alt="" />
        </article>
        <article>
          <img className="logo_1" src={logo_4} alt="" />
        </article>
      </section>
      <section className="Contact">
        <form>
          <article className="inputs">
          <div>
          <label htmlFor="UserName">UserName</label>
          <input id="UserName" type="text" />
          </div>
          <div>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" />
          </div>
          </article>
          <div className="Submit">
          <div>
          <label htmlFor="text">Send Message :</label>
          <input id="text" type="text" />
          </div>
          <button className="button">Submit</button>
          </div>
        </form>
      </section>
      </>
  )
}

export default Main