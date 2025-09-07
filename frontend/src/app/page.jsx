"use client";
import { fetchUsers } from "@/features/users/useFetchUsers";

export default function Home() {
  const { data: userData, isLoading: isLoadingUserData } = fetchUsers();
  const renderUser = () => {
    return userData?.users.map((user) => {
      return (
        <tr key={user.id}>
          <td>{user.id}</td>
          <td>{user.username}</td>
          <td>{user.email}</td>
          <td>{user.password}</td>
        </tr>
      );
    });
  };
  return (
    <table>
      <thead>
        <tr>
          <td>ID</td>
          <td>USERNAME</td>
          <td>EMAIL</td>
          <td>PASSWORD</td>
        </tr>
      </thead>
      <tbody>
        {!isLoadingUserData ? (
          renderUser()
        ) : (
          <tr>
            <td>Loading...</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
