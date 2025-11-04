import React from 'react'
import "./Home.css";
import Lateral from '../Lateral/Lateral';

function Home() {
  return (
    <div>
      <section className="container w-11/12 mx-auto">
        <div
          id="banner"
          className="
              w-full
              h-28
              mx-auto
              border-8
              border-white
              overflow-hidden
            cabecera
              shadow
              m-5
              animate-bg-banner
              

              "
        >
          <h1
            className="block text-white text-4xl font-normal tracking-wider m-7 mx-auto text-center text-banner animate-text-banner max-[768px]:text-3xl
              max-[768px]:mt-8"
          >
            CURSO DE DESARROLLO WEB
          </h1>
        </div>

        <div id="cards" className="flex flex-nowrap justify-between">
          <div className="card group">
            <span className="card-icon transform group-hover:scale-150 group-hover:text-primary group-hover:animate-card-icon">
              _
            </span>
            <h2 className="card-category  group-hover:text-white group-hover:animate-card-category">
              Desarrollo Web
            </h2>
            <p className="card-description group-hover:text-white group-hover:animate-card-description">
              Lorem ipsum dolor sit amet.
            </p>
          </div>

          <div className="card  group">
            <span className="card-icon transform group-hover:scale-150 group-hover:text-primary group-hover:animate-card-icon">
              H
            </span>
            <h2 className="card-category group-hover:text-white group-hover:animate-card-category">
              Sistemas Operativos
            </h2>
            <p className="card-description group-hover:text-white group-hover:animate-card-description">
              Lorem ipsum dolor sit amet.
            </p>
          </div>

          <div className="card  group">
            <span className="card-icon transform group-hover:scale-150 group-hover:text-primary group-hover:animate-card-icon">
              S
            </span>
            <h2 className="card-category group-hover:text-white group-hover:animate-card-category">
              Hardware
            </h2>
            <p className="card-description group-hover:text-white group-hover:animate-card-description">
              Lorem ipsum dolor sit amet.
            </p>
          </div>

          <div className="card  group">
            <span className="card-icon transform group-hover:scale-150 group-hover:text-primary group-hover:animate-card-icon">
              u
            </span>
            <h2 className="card-category group-hover:text-white group-hover:animate-card-category group-hover:animate-card-description">
              Redes e Internet
            </h2>
            <p className="card-description group-hover:text-white group-hover:animate-card-description">
              Lorem ipsum dolor sit amet.
            </p>
          </div>

          <div className="card  group">
            <span className="card-icon transform group-hover:scale-150 group-hover:text-primary group-hover:animate-card-icon">
              a
            </span>
            <h2 className="card-category group-hover:text-white group-hover:animate-card-category">
              Bases de Datos
            </h2>
            <p className="card-description group-hover:text-white group-hover:animate-card-description">
              Lorem ipsum dolor sit amet.
            </p>
          </div>
        </div>
      </section>

      <main className="container w-11/12 mx-auto flex flex-col mt-5 xs:flex-col md:flex-row ">
        <aside id="lateral" className=" order-2 flex-none  xs:w-full md:w-72 min-h-full m-5 -mt-6 xs:m-0 ">
          <Lateral />
        </aside>

        <section className="md:flex-grow md:order-1 md:mr-10 xs:w-full xs:mr-0   ">
          <h2 className="articles-header">Últimos Artículos</h2>

          <article
            className="
              article-items
          "
          >
            <div className="article-data "       >
              <span>Fecha: 17/Octubre/2025</span>
              <span>Categoría: Pruebas</span>
            </div>
            <h4
              className=" article-head " >
              <a href="#">Tiutlo del Articulo</a>
            </h4>
            <p
              className="
            article-description
            "
            >
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Obcaecati impedit autem error facilis non illum voluptatem
              cupiditate quae nemo reiciendis tempora optio incidunt maiores
              ipsam eaque vero nisi laboriosam asperiores aut eum accusantium,
              facere quidem molestiae? Eaque magnam iste vitae ipsam assumenda,
              nisi voluptatum quod maiores dolor soluta aut quo, ducimus, sunt
              reprehenderit doloribus corporis libero distinctio sequi natus
              nam.
            </p>
          </article>
          <article
            className="
              article-items
          "
          >
            <div
              className="article-data
            "
            >
              <span>Fecha: 17/Octubre/2025</span>
              <span>Categoría: Pruebas</span>
            </div>
            <h4
              className="
            article-head
            "
            >
              <a href="#">Tiutlo del Articulo</a>
            </h4>
            <p
              className="
            article-description
            "
            >
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Obcaecati impedit autem error facilis non illum voluptatem
              cupiditate quae nemo reiciendis tempora optio incidunt maiores
              ipsam eaque vero nisi laboriosam asperiores aut eum accusantium,
              facere quidem molestiae? Eaque magnam iste vitae ipsam assumenda,
              nisi voluptatum quod maiores dolor soluta aut quo, ducimus, sunt
              reprehenderit doloribus corporis libero distinctio sequi natus
              nam.
            </p>
          </article>
          <article
            className="
              article-items
          "
          >
            <div
              className="article-data
            "
            >
              <span>Fecha: 17/Octubre/2025</span>
              <span>Categoría: Pruebas</span>
            </div>
            <h4
              className="
            article-head
            "
            >
              <a href="#">Tiutlo del Articulo</a>
            </h4>
            <p
              className="
            article-description
            "
            >
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Obcaecati impedit autem error facilis non illum voluptatem
              cupiditate quae nemo reiciendis tempora optio incidunt maiores
              ipsam eaque vero nisi laboriosam asperiores aut eum accusantium,
              facere quidem molestiae? Eaque magnam iste vitae ipsam assumenda,
              nisi voluptatum quod maiores dolor soluta aut quo, ducimus, sunt
              reprehenderit doloribus corporis libero distinctio sequi natus
              nam.
            </p>
          </article>
          <article
            className="
              article-items
          "
          >
            <div
              className="article-data
            "
            >
              <span>Fecha: 17/Octubre/2025</span>
              <span>Categoría: Pruebas</span>
            </div>
            <h4
              className="
            article-head
            "
            >
              <a href="#">Tiutlo del Articulo</a>
            </h4>
            <p
              className="
            article-description
            "
            >
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Obcaecati impedit autem error facilis non illum voluptatem
              cupiditate quae nemo reiciendis tempora optio incidunt maiores
              ipsam eaque vero nisi laboriosam asperiores aut eum accusantium,
              facere quidem molestiae? Eaque magnam iste vitae ipsam assumenda,
              nisi voluptatum quod maiores dolor soluta aut quo, ducimus, sunt
              reprehenderit doloribus corporis libero distinctio sequi natus
              nam.
            </p>
          </article>
          <article
            className="
              article-items
          "
          >
            <div
              className="article-data
            "
            >
              <span>Fecha: 17/Octubre/2025</span>
              <span>Categoría: Pruebas</span>
            </div>
            <h4
              className="
            article-head
            "
            >
              <a href="#">Tiutlo del Articulo</a>
            </h4>
            <p
              className="
            article-description
            "
            >
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Obcaecati impedit autem error facilis non illum voluptatem
              cupiditate quae nemo reiciendis tempora optio incidunt maiores
              ipsam eaque vero nisi laboriosam asperiores aut eum accusantium,
              facere quidem molestiae? Eaque magnam iste vitae ipsam assumenda,
              nisi voluptatum quod maiores dolor soluta aut quo, ducimus, sunt
              reprehenderit doloribus corporis libero distinctio sequi natus
              nam.
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}

export default Home
