"use client";

import { Lottie } from "lottie-react";

// lottie-react v3 fetches the JSON itself when `src` is a path or URL.
const AnimationLottie = ({ jsonPath, width }) => {
	return <Lottie src={jsonPath} autoplay loop style={{ width: width || "95%" }} />;
};

export default AnimationLottie;
