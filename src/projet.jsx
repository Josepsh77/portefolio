import React, { useState } from "react";
import "./App.css";

const Projets = () => {

    const [filtre, setFiltre] = useState("all");

    const projects = [
        {
            id: 1, title: "Station Méteo connectée", description: "Dans le cadre de notre projet de station météo connectée, j'ai assuré le rôle d'élève 4, responsable de la communication, du stockage et de l'analyse des données, ainsi que du développement de l'API, de l'interface web et des aspects liés à la cybersécurité J'ai développé une API REST avec Flask permettant de recevoir les mesures envoyées par l'ESP32 et de les stocker dans une base de données MySQL. J'ai également conçu l'interface utilisateur web afin de visualiser les données météorologiques sous forme de tableaux et de graphiques. Enfin, j'ai participé à la sécurisation des échanges entre les capteurs et le serveur, notamment par la mise en place de protections sur l'API et des bonnes pratiques réseau.", description2: "Description du projet 1", video: "/assets/video-keba.MOV"
        },
        { id: 2, title: "Eclo (Site Ecommerce)", description: "Un projet pour l'un de mes clients concevoir et développer un site Ecommerce", image: "https://picsum.photos/300/200" },
        { id: 3, title: "Pronos (Ia)", description: "Conception d'une intelligence artificielle (flask,matplotlib,Pandas) qui à pour objectif de faire des statistques sur les matches sportifs et proposer les côtes avec le plus de chance de passer", image: "https://picsum.photos/300/200" },
    ];

    const filteredProjects =
        filtre === "all"
            ? projects
            : projects.filter((project) => project.id === filtre);

    return (
        <div>

            <div className="filtre">
                <button onClick={() => setFiltre("all")}>Tous</button>
                <button onClick={() => setFiltre(1)}>Projet 1</button>
                <button onClick={() => setFiltre(2)}>Projet 2</button>
                <button onClick={() => setFiltre(3)}>Projet 3</button>
            </div>

            <div className="projects-container">
                {filteredProjects.map((project) => (
                    <div key={project.id} className="project-card">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        {project.video && <video src={project.video} controls style={{ width: '100%', borderRadius: '0.5rem' }} />}
                        {project.image && <img src={project.image} alt={project.title} />}
                    </div>
                ))}
            </div>

        </div>
    );
};

export default Projets;
