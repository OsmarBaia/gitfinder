import "./RepoBox.css"

export default function RepoBox({title, description}){
    return(<>
    <div className="RepoContainer">
        <h4><strong>{title}</strong></h4>
        <p>{description}</p>
    </div>
    <hr/>
    </>)

}