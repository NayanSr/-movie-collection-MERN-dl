import { useGetAllMoviesQuery, useGetTopMoviesQuery } from "../../../../redux/api/movies"
import { useGetUsersQuery } from "../../../../redux/api/users";
import RealtimeCard from "./RealtimeCard";
import SecondaryCard from "./SecondaryCard";
import VideoCard from "./VideoCard";

const Main = () => {
	const { data: topMovies } = useGetTopMoviesQuery();
	const { data: visitors } = useGetUsersQuery();
	const { data: AllMovies } = useGetAllMoviesQuery();

	const totalCommentsLength = AllMovies?.map((m) => m.numReviews);
	const sumOfCommentsLength = totalCommentsLength?.reduce((acc, length) => acc + length, 0);


	return (
		<div>
			<section className="flex justify-around">
				<div className="ml-[14rem] mt-10 ">
					<div className="-translate-x-4 flex">
						<SecondaryCard pill="Users"
							content={visitors?.length}
							info="20.2k more than ususl"
							gradient="from-teal-500 to-lime-400"
						/>
						<SecondaryCard
							pill="Comments"
							content={sumOfCommentsLength}
							info="742.8 more than ususl"
							gradient="from-gray-500 to-purple-400"
						/>
						<SecondaryCard
							pill="Movies"
							content={AllMovies?.length}
							info="372+ more than usual"
							gradient="from-green-500 to-lime-400"
						/>
					</div>
					<div className="flex justify-between w-[90%] text-white mt-10 font-bold">
						<p>Top Content</p>
						<p>Comments</p>
					</div>
					{topMovies?.map((movie) => (
						<VideoCard key={movie._id} image={movie.image} title={movie.name} date={movie.year} comments={movie.numReviews} />
					))}
				</div>

				<div>
					<RealtimeCard/>
				</div>
			</section>
		</div>
	)
}

export default Main