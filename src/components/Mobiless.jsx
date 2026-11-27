/*import Cardss from "./Cardss";

function Mobiless()
{
    return(
        <>
        <h1>MOBILES</h1>
        <div className="cont">
            <Cardss name="Apple" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcyL9rB1VGh8N3iWQG2HG3MV8yfcx3aDU1V4NTrLjdhQ&s=10"/>
            <Cardss name="Samsung" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAgh-lbEVsA8Gl99w8W-_c9twt9Xn30A7JL5_KdRuAfw&s=10"/>
            <Cardss name="Motorola" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkoFf5C0szeBmpFW1v1Zx9Iw5fkbp9yWWG8q6rnkRjNQ&s=10"/>
        </div>
        </>
    )
}
export default Mobiless;*/

import Cardss from "./Cardss";

function Mobiless() {
    return(
        <>
        <h1>MOBILES</h1>

        <div className="cont">

            <Cardss
                name="Samsung"
                img="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
                discount="45"
                oldprice="104999"
                price="57999"
                bank="55000"
            />

            <Cardss
                name="Google Pixel"
                img="https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
                discount="10"
                oldprice="99999"
                price="89999"
                bank="82000"
            />

            <Cardss
                name="Apple"
                img="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
                discount="2"
                oldprice="164900"
                price="160900"
                bank="153900"
            />


        </div>
        </>
    )
}

export default Mobiless;
