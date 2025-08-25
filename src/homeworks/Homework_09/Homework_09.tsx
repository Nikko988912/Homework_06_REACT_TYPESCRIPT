import { useEffect, useState } from "react";
import Button from "components/Button/Button";
import { Card, JokeText, ErrorMessage } from "./styles";


interface Joke {
  id: number;
  type: string;
  setup: string;
  punchline: string;
}

function Homework_09() {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchJoke = async () => {
    try {
      setError(null);
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      if (!res.ok) {
        throw new Error("Network error");
      }
      const data: Joke = await res.json();
      setJoke(data);
    } catch (e) {
      setError("Some Network Error");
      setJoke(null);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: "center", color: "red" }}>Homework 09</h2>
      <Card>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        {joke && (
          <>
            <JokeText>{joke.setup}</JokeText>
            <JokeText>
              <b>{joke.punchline}</b>
            </JokeText>
          </>
        )}
        <Button name="Get New Joke" onClick={fetchJoke} />
      </Card>
    </div>
  );
}

export default Homework_09;
