import React from "react";

import {
	Navbar,
	Footer,
	Landing,
	About,
	Skills,
	Testimonials,
	Blog,
	Education,
	Experience,
	Contacts,
	Projects,
	Services,
	Achievement,
} from "../../components";
import { headerData } from "../../data/headerData";

function Main() {
	return (
		<div>
			<title>{`${headerData.name} - Porfolio`}</title>

			<Navbar />
			<Landing />
			<About />
			<Education />
			<Skills />
			<Experience />
			<Projects />
			<Achievement />
			<Services />
			<Testimonials />
			<Blog />
			<Contacts />
			<Footer />
		</div>
	);
}

export default Main;
