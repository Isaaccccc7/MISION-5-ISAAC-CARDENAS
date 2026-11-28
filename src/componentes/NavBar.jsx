
function Navbar() {

    function cambiarTema() {
        document.documentElement.classList.toggle('dark')
    }

    return (
        <nav className="flex items-center justify-between p-4 bg-white dark:bg-gray-900 shadow">

            
            <a href="./logo.png" className="text-xl font-bold text-azulona dark:text-white">
                GETAFE CF
            </a>

            
            <div className="flex items-center gap-3 md:gap-6">

                <div className="flex gap-3 md:gap-6 text-sm md:text-base font-medium text-gray-700 dark:text-gray-200">
                    <a href="#inicio" className="hover:text-azulona">Inicio</a>
                    <a href="#equipo" className="hover:text-azulona">Equipo</a>
                    <a href="#noticias" className="hover:text-azulona">Noticias</a>
                </div>

                
                <button
                    onClick={cambiarTema}
                    className="bg-azulona text-white px-3 py-2 rounded-lg hover:bg-azul-oscuro"
                >
                    Tema
                </button>

            </div>

        </nav>
    )
}

export default Navbar
