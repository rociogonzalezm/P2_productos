import logo from '/src/img/logo.webp'

export default function Header() {
    return (
        <div id="cabecera">
            <img className="logo" src={logo} alt="logo" />
            <h3 className="mensaje">Bienvenidos a la aplicación de Rocio Gonzalez</h3>
        </div>
    )
}