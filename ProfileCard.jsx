const ProfileCard = ({ name, hobby, emoji }) => (
    <article className="profile-card">
        <div className="profile-emoji" role="img" aria-label={`${name}'s favorite emoji`}>
            {emoji}
        </div>
        <h2 className="profile-name">{name}</h2>
        <p className="profile-hobby">Enjoys {hobby}</p>
    </article>
);

window.ProfileCard = ProfileCard;
