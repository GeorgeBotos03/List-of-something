import type { User } from "../../types/user";
import UserCard from "../UserCard/Usercard.tsx";
import "./CardList.css";

type CardListProps = {
  items: User[];
};

export default function CardList({ items }: CardListProps) {
  return (
    <div className="card-grid">
      {items.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
