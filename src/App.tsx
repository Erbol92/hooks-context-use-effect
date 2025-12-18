import './App.css'
import { Details, type UserDetailProps } from './components/Details/Details';
import { List } from './components/List/List'
import { useEffect, useState } from 'react'
import { Loading } from './components/Loading/Loading';

const listApiUrl:string = import.meta.env.VITE_GET_LIST_URL;
const DetailApiUrl:string = import.meta.env.VITE_GET_DETAIL_URL;

function App() {
    const [users, setUsers] = useState<UserProps[]>([])
    const [isLoading, setLoading] = useState<boolean>(true)
    const [selectedUser, setSelectedUser] = useState<UserDetailProps | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            
            await fetch(listApiUrl).then(res => {
                if (!res.ok) {
                    throw new Error('не удалось получить ответ');
                }
                return res.json();
            })
            .then(data => {
                setUsers(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('проблемы с запросом:', error);
                setLoading(false);
        })};
        setTimeout(()=>fetchUsers(), 500)
        
    }, []);

    const onClickuser = (userId: string) => {
      if (selectedUser && selectedUser.id === userId) {
            return;
        }
      setLoading(true);
      const fetchUserDetails = async () => {
          try {
              const userDetailUrl = DetailApiUrl.replace('{id}', userId);
              const res = await fetch(userDetailUrl);
              if (!res.ok) {
                  throw new Error('Не удалось получить данные о пользователе');
              }
              const userDetail = await res.json();
              setSelectedUser(userDetail);
              setLoading(false);
          } catch (error) {
              console.error('Ошибка загрузки данных о пользователе:', error);
              setLoading(false);
          }
      };

      setTimeout(()=>fetchUserDetails(), 500);
    }

  return (
    <>
    <div className='main'>
      <List users={users} onClick={onClickuser} selectedUserId={selectedUser && selectedUser.id}/>
      {selectedUser && <Details user={selectedUser} />}
    </div>
    { isLoading && <Loading/>}
    </>
  )
}

export default App
