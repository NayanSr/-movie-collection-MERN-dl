import { useDeleteCommentMutation, useGetAllMoviesQuery } from "../../redux/api/movies";
import { toast } from "react-toastify";


const AllComments = () => {
	const { data: movie, refetch } = useGetAllMoviesQuery();

	const [deleteComment] = useDeleteCommentMutation();

	const handleDeleteComment= async (movieId, reviewId)=>{

		try {
			await deleteComment({movieId, reviewId})
		   toast.success("Comment Deleted successfully.")
			refetch()

		} catch (error) {
			console.error("Error deleting comment:", error)
		}
	}

	return (
		<div>
			{movie?.map((m) => (
				<section key={m._id} className="flex flex-col justify-center items-center ">
					{m?.reviews.map((review, index) => (
						<div key={index} className="bg-[#1A1A1A] p-4 rounded-lg w-[50%] mt-[2rem] ">
							<div className="flex justify-between">
								<p className="text-xl font-semibold text-amber-200 bg-slate-600 p-2 rounded-md" >{m.name}</p>
								<strong className="text-teal-400">{review.name}</strong>
								<p className="text-gray-500">Created at:
									{/* {review.createdAt.substring(0,10)} */}
								</p>
							</div>
							<p className="my-4">{review.comment}</p>
							<button className="text-red-500 text-xl" onClick={()=>handleDeleteComment(m._id, review._id)}> Delete</button>
						</div>
					))}
				</section>
			))}
		</div>
	)
}

export default AllComments