import whitestar from "./assets/whitestar.png"
import blackstar from "./assets/blackstar.png"


export default function Star(props){

    let starIcon = props.isFilled ?  blackstar : whitestar
    
    return(
        <>
            <button
                onClick={props.onClick}
                // aria-pressed={props.isFilled}
                // aria-label = {props.isFilled ? "Remove from favorites " : "add to favorites"}
                className="favorite-button">
            <img
                src={starIcon}
                alt={props.isFilled ? "filles star icon " : "empty star icon" }
                className="favorite"   />
            </button>
        </>
    )
}