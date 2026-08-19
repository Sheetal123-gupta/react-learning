import simg from "./assets/img.png"
function Card()
{
  return(
    <div className="card">
      <img className="card-image" src={simg} alt="profile pic"></img>
      <h1 className="card-title">Sheetal Gupta</h1>
      <p className="card-desc">I am a full stack developer learner</p>
    </div>
  );
}
export default Card