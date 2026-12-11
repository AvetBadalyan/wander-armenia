import React, { lazy, Suspense } from "react";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";
// Leaflet is large and only a few views need it, so the map code is downloaded
// the first time a map is actually shown instead of with the main bundle.
const Map = lazy(() => import("./Map"));
const LazyMap = (props) => (
  <Suspense fallback={<LoadingSpinner label="Loading map" />}>
    <Map {...props} />
  </Suspense>
);
export default LazyMap;
