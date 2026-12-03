import { useState } from "react";

function App()
{

   const [title,settitle] = useState("")
  const [details,setdetails] = useState("")

const [task,settask] = useState([])


  const submithandler =(e) =>{
    e.preventDefault();
    // console.log("form submitted by",title, details) 


    const copytask =[...task] //naya wala + purana wala intact rhega
    
     copytask.push({title,details})

     

    settitle("")
      setdetails("")
       settask(copytask)
        console.log(copytask)
    
  }
 const deletenote = (idx)=>{
     const copytask = [...task]
     copytask.splice(idx,1)
  
      
     settask(copytask)
 }
 return(
 <>
 <form onSubmit={submithandler}
 className="flex justify-between lg:w-1/2 flex-col gap-4 items-start p-10 ">
    
      <input
  className="px-5 py-2 w-full border-2 rounded  "
   type="text" 
   placeholder="enter notes heading" 
   value ={title}
   onChange={(e)=>{
      settitle(e.target.value)
   }}
   />
   <input
   className="border-2 w-full  rounded px-5 py-10 "
    type="textarea" 
    placeholder="enter details"
    value={details}
    onChange={(e)=>{
      setdetails(e.target.value)
    }}
     />
     <button className="px-5 active:scale-95 active:bg-red-500 w-full py-2 rounded text-white bg-black">
      add notes
      <div className="flex flex-wrap gap-5 mt-6 h-full overflow-auto">
       
        
      </div>
     </button>
   
    
  
 </form>
 <div className="lg:w-1/2 lg:border-l-2 p-10  ">
 <h1 className="text-4xl font-bold">your notes</h1>
 <div className="flex flex-wrap gap-5 mt-6 h-full overflow-auto">
     {task.map(function(elem,idx){
       return <div key={idx} className="w-50 h-50 flex justify-between pt-9 pb-4 px-4 flex-col rounded-xl text-black bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/066/694/217/non_2x/lined-notebook-paper-vector.jpg')]">
<div>
          <h1 className="text-black p-3 leading-tight font-bold" >{elem.title}</h1>
        <p className=" mt-4 text-gray-500 p-2">{elem.details}</p>
</div>
           <button onClick={()=>{
                     deletenote(idx)
           }} className="bg-red-500 rounded cursor-pointer active:scale-95">delete</button>
        <div>

        </div>
       </div>
     })}
 </div>

 </div>
 </>
   
 )
}
export default App