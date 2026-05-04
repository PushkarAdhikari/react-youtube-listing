import './SkeletonCard.css';

const SkeletonCard = () => {
    return (
        <div className="skeleton-card">
            <div className="skeleton thumbnail"></div>

            <div className="skeleton-content">
                <div className="row">
                    <div className="skeleton avatar"></div>

                    <div className="text">
                        <div className="skeleton title"></div>
                        <div className="skeleton channel"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonCard;