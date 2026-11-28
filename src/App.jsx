
import Navbar from './componentes/NavBar'
import Hero from './componentes/Hero'
import Footer from './componentes/Footer'


function App() {
    return (
        <div className="min-h-screen bg-fondo dark:bg-gray-950">

          
            <Navbar />

          
            <Hero />

          
            <section id="equipo" className="px-6 py-16">

                <div className="max-w-6xl mx-auto">

                    <h2 className="text-3xl font-bold text-azul-oscuro dark:text-white mb-4">
                        Nuestro sentimiento
                    </h2>

                    <p className="text-gray-600 dark:text-gray-300 mb-8">
                        Representamos a una ciudad que vive el fútbol
                        con pasión, esfuerzo y orgullo.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6">
                            <h3 className="text-xl font-bold text-azulona mb-3">
                                Nuestro club
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Una historia construida con trabajo,
                                compromiso y pasión por nuestros colores.
                            </p>
                        </div>

                        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6">
                            <h3 className="text-xl font-bold text-azulona mb-3">
                                Nuestra afición
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Una afición que acompaña al equipo
                                en cada partido.
                            </p>
                        </div>

                        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6">
                            <h3 className="text-xl font-bold text-azulona mb-3">
                                Nuestra casa
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                El Coliseum, el lugar donde late
                                el corazón azulón.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            <section id="noticias" className="bg-white dark:bg-gray-900 px-6 py-16">

                <div className="max-w-6xl mx-auto">

                    <h2 className="text-3xl font-bold text-azul-oscuro dark:text-white mb-8">
                        Vive el Getafe
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <article className="bg-fondo dark:bg-gray-800 rounded-xl p-6">
                            <p className="text-azulona font-bold mb-2">
                                EL CLUB
                            </p>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                Una ciudad, unos colores
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Descubre lo que significa formar parte
                                de la familia azulona.
                            </p>
                        </article>

                        <article className="bg-fondo dark:bg-gray-800 rounded-xl p-6">
                            <p className="text-azulona font-bold mb-2">
                                LA AFICIÓN
                            </p>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                El Coliseum nos une
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Cada partido es una oportunidad
                                para defender nuestros colores.
                            </p>
                        </article>

                    </div>
                </div>
            </section>

            <Footer />

        </div>
    )
}

export default App
