import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { Link } from "react-router-dom";

export default function Users() {
  const [profiles, setProfiles] = useState([]);
  const [meId, setMeId] = useState('')

  //отправлена заявка
  const [friendProcess, setFriendProcess] = useState([]);

  //в друзьях
  const [friendTrue, setFriendTrue] = useState([]);

  //не в друзьях
  const [friendFalse, setFriendFalse] = useState([]);

  useEffect(() => {
    async function loadData() {
      const { data } = await supabase.auth.getUser();
      setMeId(data?.user?.id ?? null);
    }
    loadData();
  }, []);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from("profiles").select("id, email");
      setProfiles(data);
    }
    load();
  }, []);

  useEffect(() => {
    async function loadData() {
      const { data } = supabase.from('friendship')
    }
    loadData()
  }, [meId]);

  useEffect()
  useEffect()

  return (
    <div>
      <h2>Пользователи</h2>
      <ul>
        {profiles.map((element) => (
          <li key={element.id}>
            <Link to={`/chat/${element.id}`}>{element.email}</Link>
            <button>Добавить в друзья</button>
          </li>
        ))}
      </ul>
    </div>
  );
}