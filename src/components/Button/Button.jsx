import "./styles.css"
//name - eto distrurizaciya propsa to est ya zadayu imya peremennoi 
//potom vizivayu ee v app jsx 
//vse propsi propisani tut dolzhni figurirovat v nashem projekte
function Button({name,onButtonClick}){
    return(
    <button className="button" onClick={onButtonClick}>{name}</button>
 )
}

export default Button;

//props - eto object { kuda mozhno peredat kak peremennyu} vtoroe eto peremennoi
//{name , onClick} = props