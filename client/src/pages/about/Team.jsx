import { Grid } from "@mui/material";
import Member from "./Member";

const teamData = [
	{
		name: "Sujit Dhage",
		image: "https://res.cloudinary.com/dkcpfz625/image/upload/v1741165858/ky6jvspi0k31bsdskwtn.png",
		title: "Fullstack Developer",
		bio: "I'm a skilled MERN stack developer with expertise in MongoDB, Express, React, and Node.js. Passionate about building dynamic and efficient fullstack web applications.",
		fb: "",
		wp: "whatsapp://send?phone=+919423169155",
		gh: "https://github.com/SujitDhage1",
		email: "sujitdhage099@gmail.com"
	},
	{
		name: "ABC",
		image: "",
		title: "Competitive Programmer",
		bio: "Passionate competitive programmer constantly pushing the boundaries of computer science with a proven track record of success in programming competitions.",
		fb: "",
		wp: "",
		gh: "",
		email: ""
	},
];

const Team = () => {
	return (
		<Grid container spacing="20px" sx={{ padding: { xs: "16px", sm: "20px" } }}>
			{teamData.map((data, i) => (
				<Member key={i} data={data} />
			))}
		</Grid>
	);
};

export default Team;
