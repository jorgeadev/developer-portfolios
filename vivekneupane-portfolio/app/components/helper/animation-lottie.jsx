"use client";

import { Lottie } from "lottie-react";

const AnimationLottie = ({ animationPath, width }) => {
	return <Lottie src={animationPath} autoplay loop style={{ width: width || "90%" }} />;
};

export default AnimationLottie;
