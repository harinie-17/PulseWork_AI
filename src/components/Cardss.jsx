function Cardss(props){
    console.log(props)
    return(
        <>
        <div className="box">
            <h1>{props.name}</h1>
            <img src={props.img} alt={props.name} />
        </div>
        </>
    )
}
export default Cardss;


