import { useState } from 'react'
import TeamMemberData from './Project/TeamMember';
import { teamData } from './Project/Data/Team';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>heyy</h1>
 
 {
  teamData.map(member=>{
    return <TeamMemberData name={member.name} role={member.role} />
  })
 }
    </>
    
     
  )
}

export default App;
