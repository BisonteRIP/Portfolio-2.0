import { useState } from "react";

import ProfileCard from "./ProfileCard";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <ProfileCard
        name="Javi A. Torres"
        title="Software Engineer"
        handle="javicodes"
        status="Online"
        contactText="Contact Me"
        avatarUrl="/path/to/avatar.jpg"
        showUserInfo={true}
        enableTilt={true}
        enableMobileTilt={false}
        onContactClick={() => console.log("Contact clicked")}
      />
    </>
  );
}

export default App;
