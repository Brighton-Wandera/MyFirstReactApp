interface SuperHeroProps{
    name:string,
    power:string,
    color:string,
    age:number
}

function SuperHero({name,power,color,age}:SuperHeroProps){
    return(
        <div style={{
            backgroundColor: '#f0fff0',
            padding: '15px',
            textAlign: 'center',
            margin: '10px',
            borderRadius: '10px',
            color: 'black'
        }}>
            <h3>{name}</h3>
            <p>Power : {power}</p>
            <p>{color}</p>
            {age && <p>Age: {age}</p>}
        </div>
    )
}

export default SuperHero

// interface SuperHeroProps{
//     name:string,
//     power:string,
//     color:string,
//     age:number
// }

// function SuperHero({name,power,color,age}:SuperHeroProps){
//     return(
//         <div style={
//             backgroundColor: '#f0ffff0',
//             padding: '15px'
//             textAlign: 'center'
//             margin: '10px',
//             borderRadius: '10px'
//         }>
//             <h3>{name}</h3>
//             <p>Power : {power}</p>
//             {age && <p>Age: {age}</p>}
//         </div>
//     )
// }

// export default SuperHero