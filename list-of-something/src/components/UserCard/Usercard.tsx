import type { User } from "../../types/user";
import "./Usercard.css";

type UserCardProps = {
    user: User;
};

export default function UserCard({user}: UserCardProps ) {
    return(
        <div className="user-card">
            <img src={user.avatarUrl} alt={user.fullName} className="user-avatar" />
            <h3 className="user-name">{user.fullName}</h3>
            <p className="user-email">{user.email}</p>
            <p className="user-location">{user.city}, {user.country}</p>
        </div>
    )
}