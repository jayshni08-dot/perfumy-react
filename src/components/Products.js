import one from"../images/one.jpg"
import two from "../images/three.jpg"
import three from "../images/two.jpg"




function Products()
{
  return(
   <div className="products">
            
            <div className="box">
                
                <img src={one} alt="image-one"/>
                <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>    
            </div>
             <div className="box">
                <img src={two} />
                <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p> 
            </div>
            <div className="box">
                <img src={three} />
                <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long Lasting Perfume</p>
            </div>
  </div>   
 )       
} 

export default Products