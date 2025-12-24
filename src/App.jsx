import React, { useState } from 'react'
import "./App.css"
import { SiCircleci } from 'react-icons/si'
import { FaRegCircle } from 'react-icons/fa'
import { MdOutlineDelete } from 'react-icons/md'
import { IoCheckmarkCircle } from 'react-icons/io5'

const App = () => {
    const [task, setTask] = useState("");
    const [alltask, setAlltask] = useState([
      {label: "Rédiger un livre de business", isDone : false},
      {label: "Développer une nouvelle app", isDone : false},
    ])

    const handletaskcompletion = (index) => {
            setAlltask(
                 alltask.map((item, i) => 
                 i === index ? {...item, isDone : !item.isDone} : item
                )
            )
    }

    const handletasksubmit = () => {
         const data = {};
         (data.label = task), (data.isDone = false);
         setAlltask((prev) => [...prev, data] );
         setTask("");
    }

    const handeletaskDeletion = (index) => {
        setAlltask ((prev) => prev.filter((item, i) => i != index));
    }

  return (
    <div className='conteneur-home'>
      <div className='sous-conteneur-home '>
          <div className="en-tête">
               <SiCircleci className='icon'/>
               <h4 className='titre'>Todo liste</h4>
          </div>
          <div className="champ-input">
              <input 
              type="text" placeholder='Ajouter une tâche' className='input' 
              name='task'
              value={task}
              onChange={(e) => setTask(e.target.value) }
              />
              <span className='btn' onClick={() => handletasksubmit()}>
                  Ajouter
              </span>
          </div>
          
          <div className='conteneur-tache'>
              { alltask.map((item, index) => {
                 return(
                  <div className='sous-conteneur-tache' key={index}>
                     { item.isDone ? (
                        <>
                        <div className='tache' onClick={() => handletaskcompletion(index)} >
                         <IoCheckmarkCircle className='icon1'/>
                         <span>
                            <s> {item.label} </s>
                         </span>
                        </div>
                        </>
                     ) : (
                        <>
                        <div className='tache' onClick={() => handletaskcompletion(index)} >
                         <FaRegCircle className='icon2'/>
                         <span>
                            {item.label}
                         </span>
                        </div>
                        </>
                     )

                     }
                       <MdOutlineDelete className='iconsup' onClick={() => handeletaskDeletion(index)}/>
                  </div>
                 )
              })

              }
          </div>
      </div>
    </div>
  )
}

export default App
