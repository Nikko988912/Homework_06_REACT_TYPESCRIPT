import { useState } from "react";
import Feedback from "components/Feedback/Feedback";
import "./styles.css";

function Homework_07() {
  const [like, setLike] = useState<number>(0);
  const [dislike, setDislike] = useState<number>(0);

  const onLike = () => setLike((prev:number) => prev + 1);
  const onDislike = () => setDislike((prev:number) => prev - 1);
  const onReset = () => {
    setLike(0);
    setDislike(0);
  };

  return (
    <div className="homework_07">
      <h2>Homewokr_07</h2>
      <Feedback
        like={like}
        dislike={dislike}
        onLike={onLike}
        onDislike={onDislike}
        onReset={onReset}
      />
    </div>
  );
}

export default Homework_07;
