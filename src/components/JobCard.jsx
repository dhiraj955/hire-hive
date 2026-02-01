import dayjs from "dayjs";
import React from "react";

function JobCard(props) {
//   const skills = ["Javascript", "React", "Nodejs"];
  const date1 = dayjs(Date.now());
  const diffInDays = date1.diff(props.postedon, 'day')

  return (
    <div className="mx-5 md:mx-45 mb-4" >
      <div className="flex justify-between items-center px-3 md:px-6 py-4 bg-zinc-200 rounded-md border-2 border-black shadow-lg hover:border-[#638AFF] hover:translate-y-1 hover:scale-103 ">
        <div className="flex flex-col items-start gap-3">
          <h1 className="text-[18px] font-semibold">{props.title} -{props.company}</h1>
          <p className="text-[14px] md:text-[16px]">{props.type} . {props.experience} . {props.location}</p>
          <div className="flex items-center gap-2">
            {props.skills.map((skill) => 
              <p className="text-gray-500 text-[14px] md:text-[16px] py-1 px-2 rounded-md  border-2 border-black ">{skill}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col ml-2 md:flex-row items-center gap-4">
           <p className="text-gray-500 text-[14px] md:text-[16px] ">Posted {diffInDays} days ago</p>
           <a href={props.job_link}>

           
           <button className="text-blue-500 border border-blue-500 px-4 py-2 rounded-md cursor-pointer">Apply</button>
           </a> 
        </div>
      </div>
    </div>
  );
}

export default JobCard;
