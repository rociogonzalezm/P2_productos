export default function SearchPage(props){
    return(
        <div id="searcher">
            <h2 id="catalogo"> Este es el catálogo de productos:</h2>
            <input id="filtro"></input>
            <button id="buscador" onClick={props.onClick}>Buscar</button>
            <div id="productosresultados">
                
            </div>

        </div>
    )
}