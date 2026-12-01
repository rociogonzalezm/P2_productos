import sun from '/public/sun.webp'

export default function Header() {
    return (
        <div id="cabecera">
            <img className="logo" src={sun} alt="logo" />
            <h3 className="mensaje">Bienvenidos a la aplicación de Rocio Gonzalez</h3>
        </div>
    )
}