import { useEffect, useState } from "react";
import type { User } from "./types/user";
import type { RandomUserApiResponse } from "./types/randomUserApi";
import CardList from "./components/CardList/CardList";
import SearchInput from "./components/SearchInput";

export default function App() {
  const [items, setItems] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchItem, setSearchItem] = useState<string>("");

  const filteredItems = items.filter((u) => {
    const term = searchItem.trim().toLowerCase();
    if (!term) return true;

    return (
      u.fullName.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term)
    );
  });

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("https://randomuser.me/api/?results=24");

        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`);
        }

        const data: RandomUserApiResponse = await res.json();

        const mapped: User[] = data.results.map((u) => ({
          id: u.login.uuid,
          fullName: `${u.name.first} ${u.name.last}`,
          email: u.email,
          city: u.location.city,
          country: u.location.country,
          avatarUrl: u.picture.large,
        }));

        setItems(mapped);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Unknown error");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

return (
  <div className="page">
    <div className="header">
      <h1>List of Something</h1>
      <SearchInput searchTerm={searchItem} onSearchChange={setSearchItem} />
    </div>

    {loading && <p>Loading...</p>}
    {error && <p>Error: {error}</p>}

    {!loading && !error && filteredItems.length === 0 && <p>No results found.</p>}
    {!loading && !error && filteredItems.length > 0 && (
      <CardList items={filteredItems} />
    )}
  </div>
);
}
