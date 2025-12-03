import React from "react"
import avatar from "./assets/avatar.png"
import whitestar from "./assets/whitestar.png"
import blackstar from "./assets/blackstar.png"

export default function App() {
    const [contact, setContact] = React.useState({
        firstName: "John",
        lastName: "Doe",
        phone: "+1 (212) 555-1212",
        email: "itsmyrealname@example.com",
        isFavorite: false
    })


    let starIcon = contact.isFavorite ?  blackstar : whitestar
    
    
    function toggleFavorite() {
        setContact(prevContact=> ({  
                 ...prevContact,
                 isFavorite: !prevContact.isFavorite 
                }))
            
    } 

    return (
        <main>
            <article className="card">
                <img
                    src={avatar}
                    className="avatar"
                    alt="User profile picture of John Doe"
                />
                <div className="info">
                    <button
                        onClick={toggleFavorite}
                        aria-pressed={contact.isFavorite}
                        aria-label = {contact.isFavorite ? "Remove from favorites " : "add to favorites"}
                        className="favorite-button"
                    >
                        <img
                            src={starIcon}
                            alt={contact.isFavorite ? "filles star icon " : "empty star icon" }
                            className="favorite"
                            
                        />
                    </button>
                    <h2 className="name">
                        {contact.firstName} {contact.lastName}
                    </h2>
                    <p className="contact">{contact.phone}</p>
                    <p className="contact">{
                      contact.email
                      }</p>
                </div>

            </article>
        </main>
    )
}
