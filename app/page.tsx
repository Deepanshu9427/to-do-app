"use client";

import My_Button from "@/app/components/Button";
import {useTasks} from "@/app/TaskContext";

type Task = {
    id: number;
    text: string;
    completed: boolean;
}

function Mid_part(){
    const{tasks, completeTask, deleteTask}= useTasks();
    return(
        <div className="px-2 py-2  w-full   h-full   rounded-lg">
            <div className="flex flex-col justify-around px-4 py-4 w-full h-full ">
                <div className="bg-white rounded-lg  h-3/4 ">
                    <div className = "text-xl font-bold flex justify-center items-center w-full">All Task</div>
                    <div className="flex justify-center items-center w-full">
                        <ul className="flex flex-col justify-center items-center w-full">
                            {tasks.map((task:Task)=>(
                                <li key={task.id} className=" p-2 rounded w-2/3">
                                        {!task.completed &&
                                          <>
                                              <div className="flex justify-between items-center w-full">
                                                  <span > {task.text}</span>
                                                  <div className="flex justify-around w-1/3">
                                                      <button onClick={() => completeTask(task.id)} className="bg-green-500 text-white px-2 py-1 rounded">Complete</button>
                                                      <button onClick={() => deleteTask(task.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                                                  </div>
                                              </div>
                                          </>
                                        }
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="bg-white rounded-lg  h-1/5 flex justify-center  items-center">
                    <div className="flex justify-around items-center w-3/4 h-full ">
                        <div className="h-3/4 w-1/6  rounded-lg ">
                             <My_Button  link="/Add" title={"Add a task"} />
                        </div>
                        <div className="h-3/4 w-1/6  rounded-lg ">
                            <My_Button   link="/Completed" title={"Completed"} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Mid_part;
