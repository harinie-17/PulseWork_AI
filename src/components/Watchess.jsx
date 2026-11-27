/*import Cardss from "./Cardss";

function Watchess()
{
    return(
        <>
        <h1>Watches</h1>
        <div className="cont">
        <Cardss name="Titan" img = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpMpDc1km8qFZS8ujWhv8IEtXOvHXp_IutNC4HzDgc4g&s" />
        <Cardss name="Casio" img ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS26hLggyhcr4BZNfHEBvMCXiRNmQ0sLEYvCV35dG_sxQ&s"/>
        <Cardss name="Taxmo" img ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1zVDU5HqK5aG-tdaHdBoHIkbbNlTHfyugIJFDKI6T9Q&s=10"/>
        </div>
        </>
    )

}
export default Watchess;*/


import Cardss from "./Cardss";

function Watchess()
{
    return(
        <>
        <h1>WATCHES</h1>
        <div className="cont">
            <Cardss name="Titan" img="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" discount="30" oldprice="5999" price="4199" bank="3999"/>
            <Cardss name="Casio" img="https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500" discount="25" oldprice="7999" price="5999" bank="5500"/>
            <Cardss name="Fastrack" img="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500" discount="40" oldprice="4999" price="2999" bank="2700"/>
        </div>
        </>
    )
}
export default Watchess;
