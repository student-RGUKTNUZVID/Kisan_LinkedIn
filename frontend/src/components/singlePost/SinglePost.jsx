import "./singlePost.css";

export default function SinglePost() {
  return (
    <div className="singlePost">
      <div className="singlePostWrapper">
        <img src="img9.jpg" alt="" className="singlePostImg" />
        <h1 className="singlePostTitle">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          <div className="singlePostEdit">
            <i className="singlePostIcon fa-regular fa-pen-to-square"></i>
            <i className="singlePostIcon fa-regular fa-trash-can"></i>
          </div>
        </h1>
        <div className="singlePostInfo">
          <span className="singlePostAuthor">
            Provider : <b>Vedavyas</b>
          </span>
          <span className="singlePostDate">1 hour ago</span>
        </div>
        <p className="singlePostDesc">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias ex esse
          aliquam reiciendis, vitae commodi cum dolor iste natus, consequuntur
          hic eius! Dicta enim quam modi accusantium dolor aliquid eaque? Lorem
          ipsum, dolor sit amet consectetur adipisicing elit. Molestiae veniam
          quidem quia repudiandae consectetur, quis ea, voluptates maxime, magni
          facere modi sit quod totam? Nulla vitae aperiam dolore aspernatur
          ipsa! Lorem ipsum dolor sit, amet consectetur adipisicing elit. Labore
          atque ut minima porro excepturi tempore suscipit incidunt illo id
          fuga? Incidunt ipsum magnam, soluta mollitia perferendis aut
          laudantium quos ad! Lorem ipsum dolor sit amet consectetur adipisicing
          elit. Numquam, et. Voluptate laboriosam impedit nobis harum nesciunt,
          explicabo temporibus debitis voluptates a odit praesentium ducimus
          consequatur pariatur ut. Tempora, facilis ducimus! Lorem ipsum dolor
          sit amet consectetur adipisicing elit. Alias ex esse aliquam
          reiciendis, vitae commodi cum dolor iste natus, consequuntur hic eius!
          Dicta enim quam modi accusantium dolor aliquid eaque? Lorem ipsum,
          dolor sit amet consectetur adipisicing elit. Molestiae veniam quidem
          quia repudiandae consectetur, quis ea, voluptates maxime, magni facere
          modi sit quod totam? Nulla vitae aperiam dolore aspernatur ipsa! Lorem
          ipsum dolor sit, amet consectetur adipisicing elit. Labore atque ut
          minima porro excepturi tempore suscipit incidunt illo id fuga?
          Incidunt ipsum magnam, soluta mollitia perferendis aut laudantium quos
          ad! Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam,
          et. Voluptate laboriosam impedit nobis harum nesciunt, explicabo
          temporibus debitis voluptates a odit praesentium ducimus consequatur
          pariatur ut. Tempora, facilis ducimus!
        </p>
      </div>
    </div>
  );
}
