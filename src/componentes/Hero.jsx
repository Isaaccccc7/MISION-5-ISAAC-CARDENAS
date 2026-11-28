
function Hero() {
    return (
        <section id="inicio" className="bg-azul-oscuro text-white px-6 py-20 md:py-32">

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

                {/* Texto principal */}
                <div className="flex-1">

                    <p className="text-azul-claro font-bold uppercase tracking-widest mb-4">
                        Orgullo azulón desde 1983
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Mucho más que fútbol.
                        <span className="text-azul-claro"> Somos Getafe.</span>
                    </h1>

                    <p className="text-gray-200 text-lg mb-8">
                        Un sentimiento que une a toda una ciudad.
                        Pasión, esfuerzo y orgullo por nuestros colores.
                    </p>

                    <a
                        href="#equipo"
                        className="inline-block bg-azulona hover:bg-azul-claro text-white font-bold px-6 py-3 rounded-lg"
                    >
                        Descubre nuestro equipo
                    </a>

                </div>

                {/* Bloque visual */}
                <div className="flex-1 w-full bg-azulona rounded-xl p-8 md:p-12 text-center">

                    <p className="text-azul-claro font-bold mb-4">
                        GETAFE CLUB DE FÚTBOL
                    </p>

                    <h2 className="text-5xl md:text-7xl font-bold mb-4">
                        AZULONES
                    </h2>

                    <p className="text-white text-lg">
                        Una ciudad, unos colores, una pasión.
                    </p>

                </div>

            </div>

        </section>
    )
}

export default Hero
