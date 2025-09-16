import './UserCard.css'

type UserCardProps = {
    name: string
    age: number
    onClick: (name: string) => void
}

const UserCard = ({ name, age, onClick }: UserCardProps) => {
    const handleClick = () => {
        alert(`Hello, ${name}!`);
        onClick(name);
    };

    return (
        <div className='profile-card__container' onClick={handleClick}>
            <div className="profile-card__img-container">
                <img src='https://avatar.iran.liara.run/public' alt={`${name} avatar`} className="profile-card__img" />
            </div>
            <div className='profile-card__title'>
                <h3 className='profile-card__name'>{name}</h3>
            </div>
            <p className='profile-card__age'>Age: {age} years</p>
        </div>
    )
}

export default UserCard