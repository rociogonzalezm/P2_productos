import Card from 'react-bootstrap/Card'
export default function SearchPage(props){
    return(
        <div id="searcher">
            <h2 id="catalogo"> Este es el catálogo de productos:</h2>
            <input id="filtro" placeholder="Introduce el nombre del producto" onChange={(e)=>props.onChange(e.target.value)}/>
            <button id="buscador" onClick={props.onClick}>Buscar</button>
            <div id="productosresultados">
            <ul>
                {props.theproducts.map((i)=>{
                    return( <li  className="miproducto" key={i.id} >
                            <Card style={{ width: '18rem' }}>
                                
                                <Card.Body>
                                    <Card.Title>{i.title}</Card.Title>
                                    <img id="foto" src={i.images}  alt={"imagen del usuario " + i.firstName}/>
                                    <Card.Text>
                                    {i.description}
                                    </Card.Text>

                                </Card.Body>
                            </Card>
                            </li>
                    )
                })}
            </ul>
            </div>
      

        </div>
    )
}
/*
<div id="productosresultados">
                <ul>
                {props.theproducts.products.map((item)=>{
                    return( <li  key={props.products.id}>
                            <Card style={{ width: '18rem' }}>
                                <img src={props.products.images} alt="imagen del producto"/>
                                <Card.Body>
                                    <Card.Title>{props.products.title}</Card.Title>
                                    <Card.Text>
                                    {props.products.description}
                                    </Card.Text>
                                    <Button variant="primary">Go somewhere</Button>
                                </Card.Body>
                            </Card>
                            </li>

                    )
                })}
                </ul>
            </div>
*/