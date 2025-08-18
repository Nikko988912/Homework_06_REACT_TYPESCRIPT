import { type ReactNode } from 'react';
import { v4 } from "uuid";

import {type Car} from "./types";

import "./styles.css";

function Homework_06() {
  interface Car {
    brand: string;
    price: number;
    isDiesel: boolean;
  }

  const cars: Car[] = [
    { brand: "BMW", price: 20000, isDiesel: true },
    { brand: "Mercedes", price: 22000, isDiesel: false },
    { brand: "Porshe", price: 50000, isDiesel: true },
    { brand: "Nissan", price: 25000, isDiesel: false },
    { brand: "Audi", price: 50000, isDiesel: true },
  ];

  return (
    <div className="Homework_06_project">
      {cars.map((car, index) => (
        <div key={index} className="car-card">
          <h2>{car.brand}</h2>
          <p>Цена: ${car.price}</p>
          <p>Топливо: {car.isDiesel ? "Дизель" : "Бензин"}</p>
        </div>
      ))}
    </div>
  );
}

export default Homework_06;
