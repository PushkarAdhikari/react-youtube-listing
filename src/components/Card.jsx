const Card = ({ video }) => {
    return (
        <div className="card">
            <img
                src={video?.snippet?.thumbnails?.high?.url}
                alt={video?.snippet?.title}
            />

            <div className="card-content">
                <h3>{video?.snippet?.title}</h3>
                <p>{video?.snippet?.channelTitle}</p>
            </div>
        </div>
    );
};

export default Card;