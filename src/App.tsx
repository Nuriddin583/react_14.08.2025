import { Link, Route, Routes } from "react-router-dom";
import SignUp from "./SignUp";
import { onValue, ref, remove } from "firebase/database";
import { db } from "./firebase.config";
import { useEffect, useState } from "react";

const App = () => {
  useEffect(() => {
    getData();
  }, []);

  const [str, setStr] = useState<any[]>([]);

  const getData = () => {
    const data = ref(db, "users/");
    onValue(data, (snapshot) => {
      if (snapshot.exists()) {
        setStr(Object.values(snapshot.val()));
      } else {
        setStr([]);
      }
    });
  };

  const delItem = (id: any) => {
    const data = ref(db, "users/" + id);
    remove(data);
  };

  return (
    <div>
      <div className="w-full d-flex justify-content-between align-items-center min-h-20 p-3 bg-dark text-white">
        <h1 className="text-4xl">Logo</h1>
        <ul className="d-flex hidden gap-5">
          <li>About</li>
          <li>Product</li>
          <li>Service</li>
        </ul>
        <Link to={"/sign-up"} className="btn btn-primary">
          Sign Up
        </Link>
      </div>

      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/sign-up" element={<SignUp />} />
      </Routes>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {str.map((item) => {
            return (
              <tr key={item.id}>
                <td>{item.userName}</td>
                <td>{item.phone}</td>
                <td>{item.email}</td>
                <td>
                  <button
                    onClick={() => delItem(item.id)}
                    className="btn btn-danger"
                  >
                    X
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default App;