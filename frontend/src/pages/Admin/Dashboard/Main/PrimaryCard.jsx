import { useGetUsersQuery } from "../../../../redux/api/users"

const PrimaryCard = () => {
const {data: visitors}= useGetUsersQuery()

  return (
	 <div calssName="w-[100%] h-[10%] bg-teal-200 text-white rounded-lg p-6 ">
		<h2 className="text-2xl font-bold mb-4">Congrstulations!</h2>
		<p>You have {visitors?.length} new users, watching your content. </p>
	 </div>
  )
}

export default PrimaryCard