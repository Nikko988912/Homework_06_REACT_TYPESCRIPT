import styled from "@emotion/styled";

export const Card = styled.div`
  max-width: 400px;
  margin: 20px auto;
  padding: 20px;
  border-radius: 12px;
  background-color: #f7f7f7;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  text-align: center;
`;

export const JokeText = styled.p`
  font-size: 18px;
  margin: 10px 0;
  font-weight: 500;
`;

export const ErrorMessage = styled.p`
  color: red;
  font-weight: bold;
`;
