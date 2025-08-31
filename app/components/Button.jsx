import Link from "next/link";
function My_Button({link,title}){
    return(
        <div className=" w-full h-full">
            <Link href={link}>
                <button className="bg-green-500 text-white items-center w-full h-full rounded-lg">
                    {title}
                </button>
            </Link>
        </div>
    );
}
export default My_Button;