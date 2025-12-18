import React from "react";
import Projets from "../projet";

const PageProjectsAndGoals = () => {
    return (
        <main className="page">
            <section className="section-container">
                <h2>Projets</h2>
                <Projets />
            </section>
            <section className="section-container">
                <h2>Objectifs</h2>
                <div className="goals">
                    <p>
                        Améliorer mes compétences en <strong>développement full-stack</strong> (React, Node.js, databases).
                    </p>
                    <p>
                        Spécialiser en <strong>Machine Learning et IA</strong> via un master.
                    </p>
                    <p>
                        Contribuer à des <strong>projets open-source</strong> et créer des applications impactantes.
                    </p>
                    <p>
                        devenir <strong>Expert ia & robotique</strong> .
                    </p>
                </div>
            </section>
        </main>
    );
};

export default PageProjectsAndGoals;
