
function Footer() {
    return (
        <footer className="bg-gray-900 text-white px-6 py-10">

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Información del club */}
                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-bold text-azul-claro mb-2">
                        GETAFE CF
                    </h2>

                    <p className="text-gray-300">
                        Orgullo azulón desde 1983.
                    </p>
                </div>

                {/* Enlaces */}
                <div className="flex gap-6 text-gray-300">
                    <a href="#inicio" className="hover:text-azul-claro">
                        Inicio
                    </a>

                    <a href="#equipo" className="hover:text-azul-claro">
                        Equipo
                    </a>

                    <a href="#noticias" className="hover:text-azul-claro">
                        Noticias
                    </a>
                </div>

            </div>

            {/* Copyright */}
            <div className="max-w-6xl mx-auto border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
                © 2026 Getafe CF. Todos los derechos reservados.
            </div>

        </footer>
    )
}

export default Footer
