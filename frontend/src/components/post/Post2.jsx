import "./post2.css";

export default function Post2({ imgSrc, title, description, date }) {
  return (
    <div className="post2">
      <img className="postImg" src={imgSrc} alt={title} />
      <div className="postInfo">
        <div className="postCats">
          <span className="postCat">Agriculture</span>
          <span className="postCat">Farming</span>
        </div>
        <span className="postTitle">{title}</span>
        <hr />
        <span className="postDate">{date}</span>
      </div>
      <p className="postDesc">{description}</p>
    </div>
  );
}
