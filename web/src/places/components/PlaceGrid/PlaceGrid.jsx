import React from "react";

import PlaceCard from "../PlaceCard/PlaceCard";
import "./PlaceGrid.scss";

const PlaceGrid = ({ places, onDeleted, onSelectTag }) => (
  <ul className="place-grid">
    {places.map((place, index) => (
      <PlaceCard
        key={place.id}
        place={place}
        onDeleted={onDeleted}
        onSelectTag={onSelectTag}
        // The first card is the most likely LCP element. Eagerly loading it
        // and giving it fetch priority cuts the LCP delay significantly.
        priority={index === 0}
      />
    ))}
  </ul>
);

export default PlaceGrid;
