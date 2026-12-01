export default function SearchPage(props){
    return(
        <div id="searcher">
            <h2 id="catalogo"> Este es el catálogo de productos:</h2>
            <input id="filtro"></input>
            <button id="buscador"></button>
            <div id="productosresultados">
                {map}
            </div>

        </div>
    )
}