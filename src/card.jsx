
function Card({profile, title, text, buttonLabel,youtubeLink}){
    return(
        <div className="card">
            <img className="card-img" src={profile} alt={title} />
            <h2 className="card-title" >{title}</h2>
            <p className="card-text" >{text}</p>

            <a href={youtubeLink} target="_blank" rel="noopener noreferrer"><button className="btn">{buttonLabel}</button>
            </a>
        </div>
    );

}

export default Card